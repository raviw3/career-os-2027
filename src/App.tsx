import React, { FormEvent, useEffect, useState } from "react";
import { GeneratedComponent } from "./components/GeneratedComponent";
import { supabase, supabaseConfigured } from "./lib/supabase";
import type { Session } from "@supabase/supabase-js";
export default function App() {
  const [session,setSession]=useState<Session|null>(null);
  const [loading,setLoading]=useState(true);
  const [mode,setMode]=useState<"signin"|"signup">("signin");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  useEffect(()=>{
    if(!supabase){setLoading(false);return;}
    supabase.auth.getSession().then(({data})=>{setSession(data.session);setLoading(false);});
    const {data:listener}=supabase.auth.onAuthStateChange((_event,nextSession)=>{setSession(nextSession);setLoading(false);});
    return ()=>listener.subscription.unsubscribe();
  },[]);
  async function submit(event:FormEvent){
    event.preventDefault();if(!supabase)return;setBusy(true);setMessage("");
    try{
      if(mode==="signup"){
        const {data,error}=await supabase.auth.signUp({email:email.trim(),password,options:{emailRedirectTo:"https://raviw3.github.io/career-os-2027/"}});
        if(error)throw error;
        setMessage(data.session?"Account created. You are signed in.":"Account created. Check your email to confirm the address, then sign in.");
      }else{
        const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});if(error)throw error;
      }
    }catch(error){setMessage(error instanceof Error?error.message:"Authentication failed.");}
    finally{setBusy(false);}
  }
  if(loading)return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">Loading Career OS…</div>;
  if(!supabaseConfigured||!supabase)return <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6"><div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"><h1 className="text-2xl font-bold text-slate-900">Career OS cloud setup</h1><p className="mt-3 text-sm leading-6 text-slate-600">Cloud sign-in is not configured yet. Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> as GitHub Actions repository secrets after creating your Supabase project, then run the Pages workflow again.</p><a className="mt-5 inline-block rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white" href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">Open Supabase dashboard →</a></div></div>;
  if(!session)return <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10"><form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"><div className="mb-7"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-lg font-bold text-white">C</div><h1 className="mt-4 text-2xl font-bold text-slate-950">Career OS</h1><p className="mt-1 text-sm text-slate-500">Sign in to sync your learning progress across devices.</p></div><div className="mb-4 grid grid-cols-2 rounded-lg bg-slate-100 p-1"><button type="button" onClick={()=>{setMode("signin");setMessage("");}} className={"rounded-md py-2 text-sm font-semibold "+(mode==="signin"?"bg-white text-slate-900 shadow-sm":"text-slate-500")}>Sign in</button><button type="button" onClick={()=>{setMode("signup");setMessage("");}} className={"rounded-md py-2 text-sm font-semibold "+(mode==="signup"?"bg-white text-slate-900 shadow-sm":"text-slate-500")}>Create account</button></div><label className="block text-sm font-medium text-slate-700">Email<input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-slate-400"/></label><label className="mt-4 block text-sm font-medium text-slate-700">Password<input type="password" required minLength={8} autoComplete={mode==="signin"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-slate-400"/><span className="mt-1 block text-xs text-slate-400">Use at least 8 characters.</span></label>{message&&<p className="mt-4 rounded-lg bg-blue-50 p-3 text-sm leading-5 text-blue-800">{message}</p>}<button disabled={busy} className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50">{busy?"Please wait…":mode==="signin"?"Sign in":"Create account"}</button><p className="mt-4 text-xs leading-5 text-slate-400">Your learning record is private to your account. Use the same account on every device.</p></form></div>;
  return <GeneratedComponent userId={session.user.id} onSignOut={()=>void supabase?.auth.signOut()}/>;
}
