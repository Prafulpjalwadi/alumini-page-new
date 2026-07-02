/* ============================================================
   SVIT ALUMNI PORTAL — AUTH (localStorage-simulated)
   Stands in for the JWT + Express auth layer described in the
   brief. Swap these functions for real API calls when wiring
   up the Node/Express + MongoDB backend.
   ============================================================ */

function getUsers(){
  try{ return JSON.parse(localStorage.getItem('svit_users') || '[]'); }catch(e){ return []; }
}
function saveUsers(users){ localStorage.setItem('svit_users', JSON.stringify(users)); }

function registerUser(user){
  const users = getUsers();
  if(users.some(u => u.email.toLowerCase() === user.email.toLowerCase())){
    return { ok:false, error:'An account with this email already exists.' };
  }
  users.push(user);
  saveUsers(users);
  return { ok:true };
}

function loginUser(email, password){
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if(!user) return { ok:false, error:'Incorrect email or password.' };
  localStorage.setItem('svit_session', JSON.stringify(user));
  return { ok:true, user };
}

function logoutUser(){
  localStorage.removeItem('svit_session');
  window.location.href = 'login.html';
}

function requireAuth(){
  const user = currentUser();
  if(!user){ window.location.href = 'login.html'; }
  return user;
}
