const e={tipo:document.getElementById("nda-tipo"),vigencia:document.getElementById("nda-vigencia"),parteA:document.getElementById("nda-parte-a"),idA:document.getElementById("nda-id-a"),parteB:document.getElementById("nda-parte-b"),idB:document.getElementById("nda-id-b"),objeto:document.getElementById("nda-objeto"),ciudad:document.getElementById("nda-ciudad"),penalidad:document.getElementById("nda-penalidad"),statusOutput:document.getElementById("nda-status-output"),resVigencia:document.getElementById("res-vigencia"),resCiudad:document.getElementById("res-ciudad"),resPenalidad:document.getElementById("res-penalidad"),wordCount:document.getElementById("nda-word-count"),preview:document.getElementById("nda-preview"),btnCopy:document.getElementById("btn-copy-nda")};function u(){const t=e.tipo.value,a=Math.max(1,parseInt(e.vigencia.value||"3",10)),d=(e.parteA.value||"Parte Divulgadora").trim(),r=(e.idA.value||"N/A").trim(),c=(e.parteB.value||"Parte Receptora").trim(),s=(e.idB.value||"N/A").trim(),p=(e.objeto.value||"Evaluación de proyecto comercial").trim(),o=(e.ciudad.value||"Ciudad correspondiente").trim(),i=(e.penalidad.value||"").trim(),n=t==="mutuo",m=new Date().toLocaleDateString("es-ES",{year:"numeric",month:"long",day:"numeric"}),_=i?"SEXTA. PENALIDAD POR INCUMPLIMIENTO: En caso de divulgación no autorizada o uso indebido de la Información Confidencial, la parte incumplidora deberá indemnizar a la parte afectada con la suma de "+i+", sin perjuicio de las acciones legales adicionales por daños y perjuicios.":"SEXTA. INCUMPLIMIENTO: La parte incumplidora responderá por todos los daños y perjuicios directos e indirectos ocasionados por la divulgación no autorizada de la Información Confidencial.",l=`ACUERDO DE CONFIDENCIALIDAD (NDA) ${n?"MUTUO":"UNILATERAL"}

En ${o}, a ${m}.

REUNIDOS
De una parte, ${d}, con identificación fiscal/legal ${r} (en adelante, "${n?"Primera Parte":"Parte Divulgadora"}").
De otra parte, ${c}, con identificación fiscal/legal ${s} (en adelante, "${n?"Segunda Parte":"Parte Receptora"}").

EXPONEN
Que ambas partes desean iniciar conversaciones y evaluar una posible relación comercial o técnica cuyo objeto es: ${p}. Para ello, será necesario compartir información sensible y reservada.

CLÁUSULAS

PRIMERA. INFORMACIÓN CONFIDENCIAL: Se considera Información Confidencial toda documentación, dato técnico, código fuente, estrategia comercial, lista de clientes, precio o secreto industrial compartido de forma oral, escrita o digital.

SEGUNDA. OBLIGACIÓN DE RESERVA: ${n?"Ambas partes se obligan":"La Parte Receptora se obliga"} a mantener estricta confidencialidad, no divulgar a terceros ni utilizar la información para fines distintos al objeto de este acuerdo.

TERCERA. EXCEPCIONES: No se considerará confidencial la información que ya sea de dominio público, que haya sido desarrollada de forma independiente o que deba revelarse por mandato judicial o autoridad competente.

CUARTA. PROPIEDAD Y DEVOLUCIÓN: La Información Confidencial sigue siendo propiedad exclusiva de quien la divulga. A solicitud escrita, deberá ser devuelta o destruida de inmediato.

QUINTA. VIGENCIA: Las obligaciones de confidencialidad permanecerán vigentes durante ${a} ${a===1?"año":"años"} a partir de la firma del presente documento.

${_}

SÉPTIMA. JURISDICCIÓN: Para cualquier controversia derivada de este acuerdo, las partes se someten a los juzgados y tribunales competentes de ${o}.

En señal de conformidad, firman el presente acuerdo:

___________________________          ___________________________
${d}          ${c}
ID: ${r}                           ID: ${s}`;e.statusOutput.textContent=n?"NDA Mutuo":"NDA Unilateral",e.resVigencia.textContent=a+(a===1?" año":" años"),e.resCiudad.textContent=o,e.resPenalidad.textContent=i||"Daños y perjuicios",e.preview.value=l;const I=l.trim().split(/\s+/).length;e.wordCount.textContent=I+" palabras",e.statusOutput.classList.remove("pk-pulse-once"),e.statusOutput.offsetWidth,e.statusOutput.classList.add("pk-pulse-once")}["input","change"].forEach(t=>{[e.tipo,e.vigencia,e.parteA,e.idA,e.parteB,e.idB,e.objeto,e.ciudad,e.penalidad].forEach(a=>{a.addEventListener(t,u)})});e.btnCopy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e.preview.value);const t=e.btnCopy.textContent;e.btnCopy.textContent="¡Copiado!",setTimeout(()=>{e.btnCopy.textContent=t},1800)}catch{e.preview.select(),document.execCommand("copy")}});u();
