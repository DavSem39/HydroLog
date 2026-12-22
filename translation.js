// Browser-native local translator when supported. Never sends text to a third-party service.
export async function translateFreeText(text,target,source='auto'){
 if(!text?.trim())return {text:text||'',translated:true};
 const API=globalThis.Translator;
 if(!API?.create)return {text,translated:false,reason:'Este navegador não dispõe de tradução local integrada.'};
 const from=source==='auto'?detect(text):source;
 if(from===target)return {text,translated:true};
 try{const options={sourceLanguage:from,targetLanguage:target};if(API.availability){const state=await API.availability(options);if(state==='unavailable')return {text,translated:false,reason:'Modelo de idioma indisponível neste navegador.'}}const engine=await API.create(options);try{return {text:await engine.translate(text),translated:true}}finally{engine.destroy?.()}}catch(e){return {text,translated:false,reason:'Tradução local indisponível: '+e.message}}
}
function detect(t){const s=' '+t.toLowerCase()+' ';if(/\b(el|los|las|una|trabajo|realizado|equipo|levantamiento|mañana|buque|dragado)\b/.test(s))return'es';if(/\b(the|with|survey|completed|vessel|during|equipment|work|today)\b/.test(s))return'en';return'pt'}
