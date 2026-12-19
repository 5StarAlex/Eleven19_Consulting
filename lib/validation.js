const limits={fullName:100,organization:120,title:100,email:254,phone:30,interest:100,engagementType:100,timeline:80,budget:60,projectDescription:3000};
const required=['fullName','organization','title','email','phone','interest','engagementType','timeline','projectDescription'];
export function sanitize(value,max=3000){return String(value??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'').trim().slice(0,max)}
export function validateInquiry(input={}){
  const data={}; for(const [key,max] of Object.entries(limits)) data[key]=sanitize(input[key],max);
  data.website=sanitize(input.website,200); data.formStartedAt=sanitize(input.formStartedAt,20);
  const errors={}; for(const key of required) if(!data[key]) errors[key]='This field is required.';
  if(data.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(data.email)) errors.email='Enter a valid email address.';
  if(data.phone&&!/^[\d\s()+.\-x]{7,30}$/i.test(data.phone)) errors.phone='Enter a valid phone number.';
  if(data.projectDescription&&data.projectDescription.length<20) errors.projectDescription='Please provide at least 20 characters.';
  if(/[\r\n]/.test(data.email)) errors.email='Invalid email address.';
  const started=Number(data.formStartedAt); if(!Number.isFinite(started)||Date.now()-started<1500) errors.form='Please wait a moment before submitting.';
  return {valid:Object.keys(errors).length===0,data,errors,spam:Boolean(data.website)};
}
export function escapeHtml(value=''){return String(value).replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]))}
