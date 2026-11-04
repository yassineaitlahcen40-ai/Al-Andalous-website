"use client";
import { useState, type FormEvent } from "react";
import { dictionary } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/types";
export function ContactForm({locale}:{locale:Locale}) {
 const t=dictionary[locale]; const [ready,setReady]=useState(false);
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault(); const data=new FormData(e.currentTarget); const body=`${data.get("name")}
${data.get("email")}
${data.get("country")}

${data.get("message")}`; window.location.href=`mailto:${siteConfig.email}?subject=${encodeURIComponent("Al Andalous · Atelier")}&body=${encodeURIComponent(body)}`;setReady(true);}
 const note=locale==="ar" ? "يفتح تطبيق البريد الإلكتروني لإرسال رسالتك." : locale==="fr" ? "Ouvre votre application de messagerie pour envoyer votre message." : "Opens your email app so you can send your message.";
 return <form onSubmit={submit} className="luxury-card space-y-5 p-6 md:p-8">{([['name',t.contact.form.name,'name'],['email',t.contact.form.email,'email'],['country',t.contact.form.country,'country-name']] as const).map(([name,label,auto])=><label key={name} className="block text-sm font-semibold"><span className="mb-2 block">{label}</span><input required={name!=="country"} name={name} type={name==="email" ? "email" : "text"} autoComplete={auto} className="input-base"/></label>)}<label className="block text-sm font-semibold"><span className="mb-2 block">{t.contact.form.message}</span><textarea required name="message" className="input-base min-h-40"/></label><p className="text-sm leading-6 text-[#5b6258]">{note}</p><button type="submit" className="btn-primary">{t.contact.form.send}</button><p role="status" className="text-sm text-emerald">{ready ? note : ""}</p></form>;
}
