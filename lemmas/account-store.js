export function lemmaRemote(client){
 return {
  async read(){const {data,error}=await client.from('lemma_progress').select('revision,payload').maybeSingle();if(error)throw error;return data;},
  async write(revision,payload){const {data,error}=await client.rpc('save_lemma_progress',{p_revision:revision,p_payload:payload});if(error)throw error;return data;}
 };
}

export function practicedWords(progress){
 return Object.values(progress.practiced).reduce((total,count)=>total+count,0);
}

export function recommendAccount(account,guest){
 return practicedWords(account)-practicedWords(guest)>=50;
}

export function progressDetails(progress){
 return [`${practicedWords(progress).toLocaleString('en-US')} words practiced`,`Day ${progress.day+1} · Set ${progress.set+1}`];
}
