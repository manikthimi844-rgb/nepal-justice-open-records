import {createContext,useContext,useState,useEffect,type ReactNode} from 'react';
const Context=createContext({ne:false,t:(en:string,ne:string)=>en,toggle:()=>{}});
export function LanguageProvider({children}:{children:ReactNode}){const [ne,setNe]=useState(false);useEffect(()=>{document.documentElement.lang=ne?'ne':'en';},[ne]);return <Context.Provider value={{ne,t:(en,np)=>ne?np:en,toggle:()=>setNe(v=>!v)}}>{children}</Context.Provider>;}
export const useLanguage=()=>useContext(Context);
