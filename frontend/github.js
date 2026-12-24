// Existing repositories outside the original five stay out of the showcase.
const excluded = new Set(['portfolio','step_2nd_year','helloapp','oopsbannerb1p11',
  'math-iitkgp-resources','daytona','rock-paper-and-scissors'])

function website(value){
  try{
    const url=new URL(value)
    if(['https:','http:'].includes(url.protocol) && !url.username && !url.password)return url.href
  }catch{}
}

export async function publicProjects(curated){
  const repos=new Map()
  for(let page=1;;page++){
    const url='https://api.github.com/users/subratyadav-pro/repos?type=owner&sort=created&per_page=100&page='+page
    const response=await fetch(url,{signal:AbortSignal.timeout(10000),credentials:'omit'})
    if(!response.ok)throw new Error('GitHub '+response.status)
    const batch=await response.json()
    for(const repo of batch){
      if(repo.private!==false || repo.fork || repo.owner?.login?.toLowerCase()!=='subratyadav-pro')continue
      if(!/^[a-z0-9_.-]+$/i.test(repo.name)||excluded.has(repo.name.toLowerCase()))continue
      repos.set(repo.name,repo)
    }
    if(batch.length<100)break
  }
  const result=[]
  for(const [name,about,stack,live] of curated){
    const repo=repos.get(name)
    if(!repo)continue
    repos.delete(name)
    result.push([name,about,stack,website(repo.homepage)||live,repo.size])
  }
  for(const repo of repos.values()){
    const stack=[repo.language,...(repo.topics||[]).slice(0,4)].filter(Boolean).join(' · ')
    result.push([repo.name,repo.description||'Browse the source and project notes on GitHub.',
      stack||'Public repository',website(repo.homepage),repo.size])
  }
  return result
}
