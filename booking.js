/* JONNIE'S CUTZ — LIVE SUPABASE BOOKING + EMAILJS
   Existing database RPCs and booking settings retained. */
(() => {
 'use strict';
 const SUPABASE_URL='https://ibcavfsjdlsknlcottrt.supabase.co';
 const SUPABASE_KEY='sb_publishable_6jjLWXliu2vHwjBmwnvz0w_SlXLleM3';
 const EMAILJS_SERVICE_ID='service_7yest2m';
 const EMAILJS_ADMIN_TEMPLATE_ID='template_a98nvlb';
 const EMAILJS_CUSTOMER_TEMPLATE_ID='template_tz17gk5';
 const EMAILJS_PUBLIC_KEY='TJx3FNm7lGoHznY_k';
 const DAILY_LIMIT=20;
 const BARBERS={'Abossey Okai':['Godwin','Agbeshie'],'Zongo Market':['Albert Korley','Kekeli','Rabi (Braider)','Jonnie']};
 const form=document.getElementById('booking-form'); if(!form)return;
 const $=id=>document.getElementById(id);
 const nameInput=$('booking-name'),phoneInput=$('booking-phone'),emailInput=$('booking-email'),serviceSelect=$('booking-service'),messageInput=$('booking-message'),branchSelect=$('booking-branch'),barberSelect=$('booking-barber'),dateInput=$('booking-date'),timeSelect=$('booking-time'),status=$('booking-availability'),submitButton=$('booking-submit'),popup=$('popup');
 let availableSlotCount=0,bookingInProgress=false,requestNo=0;
 const showStatus=(message,type='')=>{status.textContent=message;status.className='booking-availability '+type};
 const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
 dateInput.min=today();
 function updateButton(){submitButton.disabled=!( !bookingInProgress&&availableSlotCount>0&&nameInput.value.trim()&&phoneInput.value.trim()&&emailInput.validity.valid&&branchSelect.value&&barberSelect.value&&serviceSelect.value&&dateInput.value&&timeSelect.value);}
 function resetTimes(message='Select a barber and date first'){requestNo++;availableSlotCount=0;timeSelect.innerHTML=`<option value="">${message}</option>`;timeSelect.disabled=true;updateButton();}
 branchSelect.innerHTML='<option value="">Select branch</option><option value="Abossey Okai">Abossey Okai</option><option value="Zongo Market">Zongo Market</option>';
 function updateBarbers(){const branch=branchSelect.value;barberSelect.innerHTML='<option value="">Select barber</option>';barberSelect.disabled=true;resetTimes('Select a barber first');if(!branch||!BARBERS[branch]){showStatus('Please select your preferred branch.');return;}BARBERS[branch].forEach(name=>{const o=document.createElement('option');o.value=name;o.textContent=name;barberSelect.append(o)});barberSelect.disabled=false;showStatus('Now select your barber and appointment date.');updateButton();}
 branchSelect.addEventListener('change',updateBarbers);
 if(!window.supabase){showStatus('Booking service could not load. Please refresh.','is-error');submitButton.disabled=true;return;}
 const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
 function formatTime(value){let [h,m]=value.substring(0,5).split(':');h=Number(h);return `${h%12||12}:${m} ${h>=12?'PM':'AM'}`;}
 async function loadAvailableTimes(){
  const selectedDate=dateInput.value,selectedBarber=barberSelect.value,current=++requestNo;availableSlotCount=0;timeSelect.innerHTML='<option value="">Loading available times...</option>';timeSelect.disabled=true;updateButton();
  if(!selectedDate){timeSelect.innerHTML='<option value="">Select a date first</option>';showStatus('Please select your appointment date.');return;}
  if(selectedDate<today()){timeSelect.innerHTML='<option value="">Invalid date</option>';showStatus('Please select today or a future date.','is-error');return;}
  if(!selectedBarber){timeSelect.innerHTML='<option value="">Select a barber first</option>';showStatus('Please select your preferred barber to see available times.');return;}
  showStatus('Checking available appointments...');
  const {data,error}=await db.rpc('get_available_slots',{p_date:selectedDate,p_barber:selectedBarber});
  if(current!==requestNo)return;
  if(error){console.error('Availability error:',error);timeSelect.innerHTML='<option value="">Unable to load times</option>';showStatus('Unable to load appointment times. Please try again.','is-error');return;}
  const slots=data||[];timeSelect.innerHTML='';
  if(slots.length&&slots[0].is_fully_booked){timeSelect.innerHTML='<option value="">Fully booked</option>';showStatus(`We have reached the limit of ${DAILY_LIMIT} bookings for this date. Please choose another date.`,'is-error');return;}
  if(!slots.length){timeSelect.innerHTML='<option value="">No available times</option>';showStatus('No available appointment times.','is-error');return;}
  const first=document.createElement('option');first.value='';first.textContent='Choose an appointment time';timeSelect.append(first);
  slots.forEach(slot=>{const o=document.createElement('option'),time=String(slot.slot_time).substring(0,5);o.value=time;o.textContent=slot.is_taken?`${formatTime(time)} — TAKEN`:`${formatTime(time)} — Available`;o.disabled=!!slot.is_taken;if(!slot.is_taken)availableSlotCount++;timeSelect.append(o)});
  timeSelect.disabled=availableSlotCount===0;updateButton();
  showStatus(availableSlotCount?`${availableSlotCount} appointment times available for ${selectedBarber}. Maximum ${DAILY_LIMIT} bookings per day.`:`All appointment times for ${selectedBarber} have been taken.`,availableSlotCount?'is-success':'is-error');
 }
 dateInput.addEventListener('change',loadAvailableTimes);barberSelect.addEventListener('change',loadAvailableTimes);timeSelect.addEventListener('change',updateButton);
 [nameInput,phoneInput,emailInput,serviceSelect].forEach(el=>{el.addEventListener('input',updateButton);el.addEventListener('change',updateButton)});
 function emailParams(b){return {customer_name:b.name,customer_email:b.email,customer_phone:b.phone,service:b.service,branch:b.branch,barber:b.barber,booking_date:b.date,booking_time:b.time,message:b.message};}
 async function notify(template,b){if(!window.emailjs)throw new Error('EmailJS library has not loaded.');return window.emailjs.send(EMAILJS_SERVICE_ID,template,emailParams(b),EMAILJS_PUBLIC_KEY);}
 function showPopup(b){if(!popup)return;popup.replaceChildren();const lines=[['✓ Booking Confirmed!',''],['Branch: ',b.branch],['Barber: ',b.barber],['Date: ',b.date],['Time: ',b.time],["Thank you for choosing Jonnie's Cutz.",'']];lines.forEach(([a,v])=>{const p=document.createElement('p');p.textContent=a+v;popup.append(p)});popup.style.display='block';setTimeout(()=>popup.style.display='none',7000);}
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(bookingInProgress)return;
  const b={name:nameInput.value.trim(),phone:phoneInput.value.trim(),email:emailInput.value.trim(),service:serviceSelect.value.trim(),branch:branchSelect.value,barber:barberSelect.value,date:dateInput.value,time:timeSelect.value,message:messageInput?.value.trim()||''};
  if(!b.name||!b.phone||!b.email||!emailInput.validity.valid||!b.service||!b.branch||!b.barber||!b.date||!b.time){showStatus('Please complete all required fields and enter a valid email address.','is-error');updateButton();return;}
  if(b.date<today()||!BARBERS[b.branch]?.includes(b.barber)){showStatus('Please select a valid appointment date, branch and barber.','is-error');return;}
  bookingInProgress=true;submitButton.disabled=true;submitButton.textContent='Confirming…';showStatus('Confirming your appointment…');
  try{
   const {data,error}=await db.rpc('create_booking',{p_customer_name:b.name,p_phone:b.phone,p_service:b.service,p_date:b.date,p_time:b.time,p_branch:b.branch,p_barber:b.barber,p_message:b.message,p_customer_email:b.email});
   if(error){console.error('Booking error:',error);showStatus('We could not confirm your booking. Please check availability and try again.','is-error');await loadAvailableTimes();return;}
   if(!data||!data.success){showStatus(data?.message||'This appointment could not be confirmed. Please choose another time.','is-error');await loadAvailableTimes();return;}
   b.time=formatTime(b.time);showPopup(b);showStatus('Your appointment has been confirmed. Thank you for booking with Jonnie’s Cutz.','is-success');form.reset();barberSelect.innerHTML='<option value="">Select barber</option>';barberSelect.disabled=true;resetTimes('Select a barber and date first');
   // Email failures do not undo a booking already confirmed in Supabase.
   const results=await Promise.allSettled([notify(EMAILJS_ADMIN_TEMPLATE_ID,b),notify(EMAILJS_CUSTOMER_TEMPLATE_ID,b)]);
   results.forEach((r,i)=>{if(r.status==='rejected')console.error(i?'Customer confirmation email failed:':'Business notification email failed:',r.reason);});
  }catch(err){console.error(err);showStatus('Something went wrong while confirming. Please try again.','is-error');}
  finally{bookingInProgress=false;submitButton.textContent='Confirm appointment ↗';updateButton();}
 });
 resetTimes('Select a barber and date first');updateButton();
})();