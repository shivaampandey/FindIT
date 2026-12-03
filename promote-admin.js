require('dotenv').config();
const mongoose=require('mongoose');
const schema=new mongoose.Schema({key:{type:String,unique:true},data:mongoose.Schema.Types.Mixed},{versionKey:false});
const Store=mongoose.model('FindItStore',schema);
(async()=>{
  const email=(process.argv[2]||'').toLowerCase().trim();
  if(!email){console.error('Usage: npm run promote-admin -- user@example.com');process.exit(1)}
  if(!process.env.MONGODB_URI){console.error('MONGODB_URI is missing from .env');process.exit(1)}
  await mongoose.connect(process.env.MONGODB_URI);
  const doc=await Store.findOne({key:'main'});
  if(!doc){console.error('FindIt data is not initialized yet. Start the app once first.');process.exitCode=1}
  else {
    const user=doc.data.users.find(u=>u.email===email);
    if(!user){console.error('No registered account found for that email. Register and verify it first.');process.exitCode=1}
    else if(!user.verified){console.error('This account is not email-verified. Verify it on the website first.');process.exitCode=1}
    else {user.role='admin';user.verified=true;doc.markModified('data');await doc.save();console.log(`Admin access granted to ${email}. Sign out and sign in again.`)}
  }
  await mongoose.disconnect();
})().catch(e=>{console.error(e.message);process.exit(1)});
