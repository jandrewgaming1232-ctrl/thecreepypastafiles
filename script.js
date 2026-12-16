const entities = [
  {id:"lost-silver",name:"LOST SILVER",alias:"The Lost Pokémon Save",threat:"HIGH",level:"high",status:"UNCONFIRMED / DIGITAL",appearance:"2010 · Pokémon creepypasta",summary:"A lost-game urban legend about a corrupted Pokémon save and a lonely, unfinished world. Retellings describe a file that remembers the player after the cartridge is put away.",abilities:"Corrupted save data · Persistent in-game presence (fiction)",themeSong:"iNSaNiTY — CircusP",incident:"The save file with no trainer",notes:"This record follows the supplied Lost Silver artwork; versions of the story vary.",category:"digital",glow:"#8b131d",images:["assets/characters/lost-silver.jpg"],mood:"SAVE FILE RECOVERED"},
  {id:"eyeless-jack",name:"EYELESS JACK",alias:"The Collector",threat:"HIGH",level:"high",status:"UNCONFIRMED",appearance:"2012 · Creepypasta community",summary:"A hooded figure with dark, empty sockets and a reputation for appearing in bedrooms. Stories describe missing organs, though accounts vary widely.",abilities:"Nocturnal appearances · Unverified predation",themeSong:"Back from the Dead — Skillet",incident:"The empty bedside photograph",notes:"Reported sightings are anecdotal and contradictory.",category:"characters",glow:"#17344b",images:["assets/characters/eyeless-jack.jpg"],mood:"HALLWAY AT 2:14"},
  {id:"homicidal-liu",name:"HOMICIDAL LIU",alias:"Liu Woods",threat:"HIGH",level:"high",status:"UNCONFIRMED",appearance:"2010s · Creepypasta community",summary:"A character from the wider Jeff the Killer story universe, depicted in the supplied archive artwork as a separate subject. Details differ between fan-written accounts.",abilities:"Human in most accounts · Conflicting retellings",themeSong:"Whispers in My Head — Onlap",incident:"The brother's side of the story",notes:"This entry is limited to the selected character artwork; no single canon is assumed.",category:"characters",glow:"#701b22",images:["assets/characters/homicidal-liu.jpg"],mood:"THE OTHER SIDE OF THE STORY"},
  {id:"sonic-exe",name:"SONIC.EXE",alias:"X / The Game",threat:"CRITICAL",level:"critical",status:"DORMANT? / DIGITAL",appearance:"2011 · Online horror fiction",summary:"A fictional, corrupted game entity depicted as a familiar mascot distorted beyond recognition. The story spread through a haunted-game narrative and fan remixes.",abilities:"Interface mimicry · Persistence in derivative media",themeSong:"Game Over — Falling In Reverse",incident:"The disk marked “SONIC.EXE”",notes:"No executable is hosted here. This record is fiction; do not download unknown files.",category:"digital",glow:"#8a1117",images:["assets/characters/sonic-exe.jpg"],mood:"YOUR GAME IS NOT A GAME"},
  {id:"laughing-jack",name:"LAUGHING JACK",alias:"The Imaginary Friend",threat:"ELEVATED",level:"elevated",status:"DORMANT",appearance:"2013 · Online horror fiction",summary:"A monochrome clown-like character from a tragic supernatural tale. The cheerful appearance masks a violent turn in the story's shifting versions.",abilities:"Manifestation in narrative · Unverified influence",themeSong:"Monster — Skillet",incident:"The toy box found in the attic",notes:"Character depictions differ across adaptations.",category:"characters",glow:"#50212a",images:["assets/characters/laughing-jack.jpg"],mood:"CAROUSEL OUT OF TUNE"},
  {id:"ben-drowned",name:"BEN DROWNED",alias:"Haunted Cartridge",threat:"CRITICAL",level:"critical",status:"ACTIVE / DIGITAL",appearance:"2010 · Majora's Mask creepypasta",summary:"An unexplained presence reported inside a second-hand game cartridge. Players describe corrupted saves, impossible dialogue, and a figure that appears where no character should be.",abilities:"Save-file alteration · Apparent fourth-wall awareness",themeSong:"Ride — Twenty One Pilots",incident:"The Moon Children messages",notes:"Do not connect recovered hardware to a network.",category:"digital",glow:"#153c3d",images:["assets/characters/ben-drowned.jpg","assets/characters/ben-drowned-portrait.jpg"],mood:"DROWNING SIGNAL"},
  {id:"slender",name:"SLENDER MAN",alias:"The Tall One",threat:"CRITICAL",level:"critical",status:"UNLOCATED",appearance:"2009 · Something Awful",summary:"A faceless, unnaturally tall figure associated with disappearances, wooded locations, and photographs in which it was not present when the shutter was pressed.",abilities:"Spatial displacement · Visual distortion · Unverified appendages",themeSong:"The Lost and Damned Theme · The Punisher End Title",incident:"The 8-page recordings",notes:"Witnesses report missing time and persistent camera artifacts.",category:"apparition",glow:"#243027",images:["assets/wallpapers/slender-man.png"],shape:"slender",mood:"FIGURE IN THE TREES"},
  {id:"jeff",name:"JEFF THE KILLER",alias:"Go to Sleep",threat:"HIGH",level:"high",status:"UNCONFIRMED",appearance:"2008 · Internet forums",summary:"A pale, smiling figure from a chain of conflicting accounts. The image and story have changed through countless reposts; no original source is fully verified.",abilities:"Unknown · Possible image-based propagation",themeSong:"Get Out Alive — Three Days Grace",incident:"The unsourced photograph",notes:"Image provenance remains disputed. Avoid treating retellings as evidence.",category:"characters",glow:"#3c1618",images:["assets/wallpapers/jeff-the-killer.png"],shape:"jeff",mood:"SOMEONE AT THE WINDOW"},
  {id:"smile",name:"SMILE DOG",alias:"smile.jpg",threat:"HIGH",level:"high",status:"RECURRING / IMAGE",appearance:"2000s · Imageboard folklore",summary:"A cursed-image legend centered on a photograph said to bring nightmares until it is shared. Reposts vary; the fear lies in the demand to pass it on.",abilities:"Dream intrusion (reported) · Compulsion folklore",themeSong:"The Beautiful People — Marilyn Manson",incident:"The image that would not stay deleted",notes:"No image in this archive reproduces the alleged original.",category:"apparition",glow:"#382218",images:["assets/wallpapers/smile-dog.png"],shape:"smile",mood:"PASS IT ON"},
  {id:"jane",name:"JANE THE KILLER",alias:"The Survivor",threat:"ELEVATED",level:"elevated",status:"UNCONFIRMED",appearance:"2012 · Online horror fiction",summary:"A character who emerged in response to the Jeff the Killer story, told as an avenger and survivor. The archive retains her record as a study in collaborative folklore.",abilities:"Unknown · Human in most accounts",themeSong:"Odo — Ado",incident:"The letter addressed to no one",notes:"No single canonical version of this story exists.",category:"characters",glow:"#281d28",images:["assets/wallpapers/jane-the-killer.png"],shape:"jane",mood:"SHE REMEMBERS"}
];

const themes = [
  {title:"iNSaNiTY",artist:"CircusP",file:"CircusP - iNSaNiTY.mp3",characterId:"lost-silver"},
  {title:"Back from the Dead",artist:"Skillet",file:"Skillet - Back from the Dead.mp3",characterId:"eyeless-jack"},
  {title:"Whispers in My Head",artist:"Onlap",file:"Onlap - Whispers In My Head.mp3",characterId:"homicidal-liu"},
  {title:"Game Over",artist:"Falling In Reverse",file:"Falling In Reverse - Game Over.mp3",characterId:"sonic-exe"},
  {title:"Monster",artist:"Skillet",file:"Skillet - Monster.mp3",characterId:"laughing-jack"},
  {title:"Ride",artist:"Twenty One Pilots",file:"Twenty One Pilots - Ride.mp3",characterId:"ben-drowned"},
  {title:"Odo",artist:"Ado",file:"Ado - Odo.mp3",characterId:"jane"},
  {title:"The Beautiful People",artist:"Marilyn Manson",file:"Marilyn Manson - The Beautiful People.mp3",characterId:"smile"},
  {title:"Get Out Alive",artist:"Three Days Grace",file:"Three Days Grace - Get Out Alive.mp3",characterId:"jeff"},
  {title:"The Punisher End Title",artist:"Unknown",file:"The Punisher End Title.mp4",characterId:"slender"},
  {title:"The Lost and Damned Theme",artist:"Unknown",file:"The Lost and Damned Theme.mp3",characterId:"slender"}
];

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
let toastTimer;
let currentTrack = -1;
const themeFiles = new Map();
const themeUrls = new Map();
const savedThemeFiles = new Set();
const audio = $("#theme-audio");
const backgroundAudio = $("#background-audio");
const backgroundToggle = $("#background-toggle");
const backgroundFileInput = $("#background-file");
let backgroundAudioUrl="";
let backgroundFileName="";
let backgroundFileSaved=false;
backgroundAudio.volume=.3;
backgroundAudio.loop=true;
const musicDatabaseName="creepypasta-files-music";
let musicDatabasePromise;
const laughAudio = new Audio("assets/audio/sonic-exe-laugh.mp3");
laughAudio.preload="auto";
laughAudio.volume=.45;

function notify(message){
  const toast=$("#toast");
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("show"),3600);
}
function openMusicDatabase(){
  if(!("indexedDB" in window))return Promise.reject(new Error("This browser does not support local music storage."));
  if(!musicDatabasePromise){
    musicDatabasePromise=new Promise((resolve,reject)=>{
      const request=indexedDB.open(musicDatabaseName,1);
      request.onupgradeneeded=()=>{
        if(!request.result.objectStoreNames.contains("music"))request.result.createObjectStore("music",{keyPath:"id"});
      };
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error||new Error("Could not open local music storage."));
      request.onblocked=()=>reject(new Error("Local music storage is blocked by another open site tab."));
    });
  }
  return musicDatabasePromise;
}
async function saveMusicFile(id,file){
  const database=await openMusicDatabase();
  await new Promise((resolve,reject)=>{
    const transaction=database.transaction("music","readwrite");
    transaction.objectStore("music").put({id,name:file.name,type:file.type,blob:file});
    transaction.oncomplete=resolve;
    transaction.onerror=()=>reject(transaction.error||new Error("Could not save this music file."));
    transaction.onabort=()=>reject(transaction.error||new Error("Saving this music file was aborted."));
  });
}
async function readSavedMusicFiles(){
  const database=await openMusicDatabase();
  return new Promise((resolve,reject)=>{
    const request=database.transaction("music","readonly").objectStore("music").getAll();
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error||new Error("Could not read saved music files."));
  });
}
function updateBackgroundControl(){
  const loaded=Boolean(backgroundAudio.src), playing=loaded&&!backgroundAudio.paused;
  backgroundToggle.textContent=!loaded?"♫ SET BACKGROUND MUSIC":playing?"Ⅱ PAUSE BACKGROUND":"▶ PLAY BACKGROUND";
  backgroundToggle.setAttribute("aria-pressed",String(playing));
  $("#background-status").textContent=loaded
    ? `${playing?"LOOPING":"PAUSED"}: ${backgroundFileName} · ${backgroundFileSaved?"SAVED IN THIS BROWSER":"NOT SAVED"}`
    : "Click SET BACKGROUND MUSIC and choose “Sonic exe music ost - Data Select.mp3”. It pauses when a character theme starts; the file stays on your device.";
}
function pauseBackgroundMusic(){
  backgroundAudio.pause();
  updateBackgroundControl();
}
function resumeBackgroundMusic(){
  if(!backgroundAudio.src)return;
  backgroundAudio.play().then(updateBackgroundControl).catch(error=>{
    updateBackgroundControl();
    console.error("Could not resume background music.",error);
    notify("BACKGROUND MUSIC COULD NOT BE RESUMED.");
  });
}
async function loadBackgroundMusic(file){
  if(!file)return;
  stopAudio();
  backgroundAudio.pause();
  if(backgroundAudioUrl)URL.revokeObjectURL(backgroundAudioUrl);
  backgroundAudioUrl=URL.createObjectURL(file);
  backgroundFileName=file.name;
  backgroundFileSaved=false;
  backgroundAudio.src=backgroundAudioUrl;
  backgroundAudio.load();
  updateBackgroundControl();
  backgroundAudio.play().then(()=>{
    updateBackgroundControl();
    notify("BACKGROUND MUSIC PLAYING IN A LOOP. SAVING IT IN THIS BROWSER.");
  }).catch(()=>{
    updateBackgroundControl();
    notify("BACKGROUND MUSIC COULD NOT BE PLAYED. CHECK THAT THE FILE IS AN MP3.");
  });
  try{
    await saveMusicFile("background",file);
    backgroundFileSaved=true;
    updateBackgroundControl();
    notify("BACKGROUND MUSIC SAVED IN THIS BROWSER.");
  }catch(error){
    console.error("Could not save background music.",error);
    updateBackgroundControl();
    notify("BACKGROUND MUSIC PLAYS FOR THIS VISIT, BUT COULD NOT BE SAVED IN THIS BROWSER.");
  }
}
function toggleBackgroundMusic(){
  if(!backgroundAudio.src){
    backgroundFileInput.click();
    return;
  }
  if(backgroundAudio.paused){
    stopAudio();
    backgroundAudio.play().then(updateBackgroundControl).catch(()=>{
      notify("BACKGROUND MUSIC COULD NOT BE PLAYED. CHECK THAT THE FILE IS AN MP3.");
    });
  }else pauseBackgroundMusic();
}
function resumeBackgroundAfterGesture(){
  if(!backgroundAudio.src||!backgroundAudio.paused)return;
  backgroundAudio.play().then(()=>{
    updateBackgroundControl();
    notify("SAVED BACKGROUND MUSIC STARTED.");
  }).catch(()=>{
    updateBackgroundControl();
  });
}
function artMarkup(item, extra=""){
  const visual=item.images[0]
    ? `<img class="case-image" src="${item.images[0]}" alt="${item.name} archive artwork" loading="lazy">`
    : `<div class="art-silhouette ${item.shape}" aria-hidden="true"></div>`;
  return `<div class="case-art ${extra}" style="--art-glow:${item.glow}">${visual}</div>`;
}
function caseFileLabel(item){
  return themes.some(track=>track.characterId===item.id)
    ? `${item.name} case file. Activate to open its story, play its theme, and hear a short laugh.`
    : `${item.name} case file. Activate to open its story and hear a short laugh. No theme song is assigned.`;
}
function renderHome(){
  $("#home-cases").innerHTML=entities.slice(0,4).map((item,i)=>`<article class="case-card" data-entity="${item.id}" tabindex="0" aria-label="${caseFileLabel(item)}">${artMarkup(item)}<div class="case-meta"><span>CF-${String(i+1).padStart(3,"0")} / ${item.status.split(" / ")[0]}</span><span class="threat-tag">${item.threat}</span></div><div class="case-info"><h3>${item.name}</h3><p>${item.alias} / ${item.appearance}</p><a class="case-link" href="#entities" data-open-entity="${item.id}">OPEN CASE FILE &nbsp;↗</a></div></article>`).join("");
}
function renderEntities(){
  const query=$("#entity-search").value.trim().toLowerCase(), threat=$("#threat-filter").value;
  const matches=entities.filter(x=>(threat==="all"||x.level===threat)&&`${x.name} ${x.alias} ${x.summary} ${x.abilities} ${x.themeSong} ${x.incident} ${x.notes}`.toLowerCase().includes(query));
  $("#entity-grid").innerHTML=matches.map((item,i)=>`<article class="entity-card" data-entity="${item.id}" tabindex="0" aria-label="${caseFileLabel(item)}">${artMarkup(item)}<div class="case-meta"><span>CF-${String(i+1).padStart(3,"0")}</span><span class="threat-tag">THREAT: ${item.threat}</span></div><div class="case-info"><h3>${item.name}</h3><p>${item.alias} / STATUS: ${item.status}</p><p class="entity-summary"><strong>STORY SUMMARY</strong>${item.summary}</p><div class="entity-details"><div class="detail-item"><small>THREAT LEVEL</small><span>${item.threat}</span></div><div class="detail-item"><small>FIRST APPEARANCE</small><span>${item.appearance}</span></div><div class="detail-item"><small>ABILITIES</small><span>${item.abilities}</span></div><div class="detail-item"><small>THEME SONG</small><span>${item.themeSong}</span></div><div class="detail-item"><small>KNOWN INCIDENT</small><span>${item.incident}</span></div><div class="detail-item"><small>CLASSIFIED NOTES</small><span>${item.notes}</span></div></div><div class="entity-actions"><a href="#audio">♫ VIEW THEMES</a><button data-entity-note="${item.id}">▤ CLASSIFIED NOTE</button></div></div></article>`).join("");
  $("#record-count").textContent=`${String(matches.length).padStart(2,"0")} RECORD${matches.length===1?"":"S"}`;
  if(!matches.length)$("#entity-grid").innerHTML='<p class="database-note">NO RECORDS MATCH THIS QUERY. CHECK SPELLING OR CLEAR THE FILTER.</p>';
}

const artworks=entities.flatMap(entity=>{
  const images=entity.images.length?entity.images:[null];
  return images.map((image,index)=>({
    ...entity,
    image,
    artworkId:`${entity.id}-${index+1}`,
    title:index===0?entity.name:`${entity.name} / ALT FRAME`,
    number:""
  }));
}).map((art,index)=>({...art,number:String(index+1).padStart(2,"0")}));

function renderWallpapers(){
  $("#wallpaper-grid").innerHTML=artworks.map(item=>`<article class="wallpaper-card" data-category="${item.category}" data-wallpaper="${item.artworkId}"><div class="wallpaper-art" data-preview="${item.artworkId}" style="--art-glow:${item.glow}">${item.image?`<img class="case-image" src="${item.image}" alt="${item.title} archive artwork" loading="lazy">`:`<div class="art-silhouette ${item.shape}" aria-hidden="true"></div>`}<div class="art-hud" data-number="${item.number}"></div><div class="art-signal"></div></div><div class="wallpaper-caption"><b>${item.title}</b><span>CF-WP-${item.number}</span></div><div class="wallpaper-actions"><button data-preview="${item.artworkId}">▧ PREVIEW</button><button data-download="${item.artworkId}">↓ DOWNLOAD</button></div></article>`).join("");
}

function formatTime(seconds){
  if(!Number.isFinite(seconds)||seconds<0)return "--:--";
  const mins=Math.floor(seconds/60), secs=Math.floor(seconds%60);
  return `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
}
function renderPlaylist(){
  $("#playlist").innerHTML=themes.map((track,index)=>{
    const character=entities.find(entity=>entity.id===track.characterId);
    return `<div class="playlist-item" data-track="${index}" role="button" tabindex="0"><span class="playlist-num">${String(index+1).padStart(2,"0")}</span><span><span class="playlist-name">${track.title}</span><span class="playlist-sub">${track.artist} / ${character.name}</span></span><span class="playlist-duration" data-duration="${index}">LOAD FILE</span></div>`;
  }).join("");
  $("#waveform").innerHTML=Array.from({length:64},(_,i)=>`<i style="--h:${12+((i*37+11)%72)}%;--delay:${(i%13)*-83}ms;--duration:${410+(i%9)*77}ms"></i>`).join("");
}
function updatePlaylistFiles(){
  $$(".playlist-item").forEach((item,index)=>{
    const ready=themeFiles.has(index);
    const character=entities.find(entity=>entity.id===themes[index].characterId);
    item.classList.toggle("file-ready",ready);
    $(".playlist-sub",item).textContent=`${themes[index].artist} / ${character.name} / ${ready?(savedThemeFiles.has(index)?"SAVED":"READY"):"LOAD FILE"}`;
    if(ready&&index!==currentTrack)$(`[data-duration="${index}"]`).textContent=savedThemeFiles.has(index)?"SAVED":"READY";
  });
}
async function loadThemeFiles(files){
  let matched=0;
  const saves=[];
  for(const file of files){
    const fileName=file.name.toLowerCase();
    const index=themes.findIndex(track=>{
      const expected=track.file.toLowerCase();
      return fileName===expected||fileName.endsWith(`-${expected}`);
    });
    if(index<0)continue;
    const oldUrl=themeUrls.get(index);
    if(oldUrl)URL.revokeObjectURL(oldUrl);
    themeFiles.set(index,file);
    themeUrls.set(index,URL.createObjectURL(file));
    savedThemeFiles.delete(index);
    saves.push(saveMusicFile(`theme:${index}`,file).then(()=>{
      savedThemeFiles.add(index);
      updatePlaylistFiles();
    }).catch(error=>{
      console.error(`Could not save theme file ${file.name}.`,error);
      return {index,error};
    }));
    matched++;
  }
  updatePlaylistFiles();
  if(currentTrack>=0&&themeFiles.has(currentTrack))playTrack(currentTrack);
  const saveResults=await Promise.all(saves);
  const failedSaves=saveResults.filter(Boolean).length;
  if(matched)notify(failedSaves
    ? `${matched} THEME FILE${matched===1?"":"S"} READY; ${failedSaves} COULD NOT BE SAVED FOR NEXT TIME.`
    : `${matched} THEME FILE${matched===1?"":"S"} SAVED IN THIS BROWSER.`);
  else notify("NO MATCHING THEME FILES SELECTED. CHOOSE THE TRACK FILES LISTED IN THE ARCHIVE.");
}
async function restoreSavedMusic(){
  try{
    const records=await readSavedMusicFiles();
    for(const record of records){
      if(!(record.blob instanceof Blob))continue;
      if(record.id==="background"){
        backgroundFileName=record.name;
        backgroundFileSaved=true;
        backgroundAudioUrl=URL.createObjectURL(record.blob);
        backgroundAudio.src=backgroundAudioUrl;
        backgroundAudio.load();
        backgroundAudio.pause();
        updateBackgroundControl();
        continue;
      }
      if(!record.id.startsWith("theme:"))continue;
      const index=Number(record.id.slice("theme:".length));
      if(!Number.isInteger(index)||index<0||index>=themes.length)continue;
      themeFiles.set(index,record.blob);
      themeUrls.set(index,URL.createObjectURL(record.blob));
      savedThemeFiles.add(index);
    }
    updatePlaylistFiles();
    const restored=savedThemeFiles.size+(backgroundFileSaved?1:0);
    if(restored)notify(`${restored} SAVED MUSIC FILE${restored===1?"":"S"} RESTORED FROM THIS BROWSER.`);
    if(backgroundFileSaved){
      backgroundAudio.play().then(updateBackgroundControl).catch(error=>{
        updateBackgroundControl();
        if(error.name==="NotAllowedError"){
          notify("CLICK OR TAP THE PAGE TO START YOUR SAVED BACKGROUND MUSIC.");
          document.addEventListener("pointerdown",event=>{
            if(event.target.closest("#background-toggle"))return;
            resumeBackgroundAfterGesture();
          },{once:true});
        }else{
          console.error("Could not autoplay saved background music.",error);
          notify("SAVED BACKGROUND MUSIC COULD NOT BE PLAYED. USE THE AUDIO ARCHIVE CONTROLS.");
        }
      });
    }
  }catch(error){
    console.error("Could not restore saved music files.",error);
    $("#background-status").textContent="Could not access saved music in this browser. You can select the files again.";
  }
}
function playArchiveLaugh(){
  if(audio.muted)return;
  laughAudio.pause();
  laughAudio.currentTime=0;
  laughAudio.play().catch(()=>notify("ARCHIVE LAUGH AUDIO UNAVAILABLE; THEME PLAYBACK CONTINUES."));
}
function activateEntityFile(entityId){
  const character=entities.find(entity=>entity.id===entityId);
  if(!character)return;
  pauseBackgroundMusic();
  playArchiveLaugh();
  const trackIndex=themes.findIndex(track=>track.characterId===entityId);
  if(trackIndex<0){
    currentTrack=-1;
    stopAudio();
    $$(".playlist-item").forEach(item=>item.classList.remove("selected"));
    notify(`${character.name}: NO THEME SONG IS ASSIGNED.`);
    return;
  }
  playTrack(trackIndex);
}
function stopAudio(){
  audio.pause();
  $("#visualizer").classList.remove("playing");
  $("#play-track").textContent="▶";
  $("#player-state").textContent="STANDBY";
  if(!$("#modal-play-theme").hidden)$("#modal-play-theme").textContent="▶ PLAY THEME";
}
function playTrack(index){
  if(index<0)index=themes.length-1;
  if(index>=themes.length)index=0;
  pauseBackgroundMusic();
  if(audio.src&&currentTrack===index&&!audio.paused){stopAudio();resumeBackgroundMusic();return}
  currentTrack=index;
  const track=themes[index], file=themeFiles.get(index);
  const character=entities.find(entity=>entity.id===track.characterId);
  $("#track-title").textContent=track.title.toUpperCase();
  $("#track-subtitle").textContent=`${character.name} / ${track.artist} / ${file?"LOCAL FILE READY":"LOCAL FILE REQUIRED"}`;
  $("#signal-readout").textContent=file?"LOCAL":"—";
  $$(".playlist-item").forEach((item,i)=>item.classList.toggle("selected",i===index));
  if(!file){
    stopAudio();
    notify(`SELECT “${track.file}” TO PLAY THIS THEME. THE FILE STAYS ON YOUR DEVICE.`);
    $("#theme-files").click();
    return;
  }
  stopAudio();
  audio.src=themeUrls.get(index);
  audio.play().then(()=>{
    $("#visualizer").classList.add("playing");
    $("#play-track").textContent="Ⅱ";
    $("#player-state").textContent="PLAYING";
    if($("#wallpaper-modal").dataset.entity===track.characterId&&!$("#modal-play-theme").hidden){
      $("#modal-play-theme").textContent="Ⅱ PAUSE THEME";
    }
  }).catch(()=>notify("THIS FILE COULD NOT BE PLAYED BY THE BROWSER."));
}
function setPage(id){
  const page=$(`#${id}`);
  if(!page)return;
  $$(".page").forEach(item=>item.classList.toggle("active",item===page));
  $$(".nav-link").forEach(item=>item.classList.toggle("active",item.dataset.page===id));
  $(".main-nav").classList.remove("open");
  $(".menu-toggle").setAttribute("aria-expanded","false");
  window.scrollTo({top:0,behavior:"smooth"});
}
function openPreview(id){
  const item=artworks.find(art=>art.artworkId===id);
  if(!item)return;
  $("#modal-content").classList.remove("story-mode");
  $("#character-story").hidden=true;
  $("#modal-download").hidden=false;
  $("#modal-play-theme").hidden=true;
  $("#modal-kicker").textContent="RECOVERED IMAGE / PREVIEW";
  delete $("#wallpaper-modal").dataset.entity;
  $("#modal-title").textContent=item.title;
  const visual=item.image
    ? `<img class="case-image${item.image.includes("/wallpapers/")?" wallpaper-full-frame":""}" src="${item.image}" alt="${item.title} archive artwork">`
    : `<div class="art-silhouette ${item.shape}" aria-hidden="true"></div>`;
  $("#modal-art").innerHTML=`${visual}<div class="art-hud" data-number="${item.number}"></div><div class="art-signal"></div>`;
  $("#modal-art").style.setProperty("--art-glow",item.glow);
  $("#modal-download").dataset.download=id;
  $("#wallpaper-modal").hidden=false;
  document.body.style.overflow="hidden";
  $(".modal-close").focus();
}
function openCharacterStory(item){
  if(!item)return;
  const visual=item.images[0]
    ? `<img class="case-image" src="${item.images[0]}" alt="${item.name} archive artwork">`
    : `<div class="art-silhouette ${item.shape}" aria-hidden="true"></div>`;
  const themeIndices=themes.flatMap((track,index)=>track.characterId===item.id?[index]:[]);
  const themeSelect=$("#modal-theme-select");
  themeSelect.innerHTML=themeIndices.map(index=>`<option value="${index}">${themes[index].title} — ${themes[index].artist}</option>`).join("");
  themeSelect.hidden=themeIndices.length<2;
  const selectedTheme=themeIndices.includes(currentTrack)?currentTrack:themeIndices[0];
  if(selectedTheme!==undefined)themeSelect.value=String(selectedTheme);
  $("#modal-content").classList.add("story-mode");
  $("#modal-kicker").textContent="CASE FILE / STORY EXTRACT";
  $("#modal-title").textContent=item.name;
  $("#modal-art").innerHTML=`${visual}<div class="art-hud" data-number="${String(entities.indexOf(item)+1).padStart(3,"0")}"></div><div class="art-signal"></div>`;
  $("#modal-art").style.setProperty("--art-glow",item.glow);
  $("#character-story-text").textContent=item.summary;
  $("#story-incident").textContent=item.incident;
  $("#story-alias").textContent=item.alias;
  $("#story-appearance").textContent=item.appearance;
  $("#story-threat").textContent=item.threat;
  $("#story-status").textContent=item.status;
  $("#story-theme-name").textContent=item.themeSong;
  $("#wallpaper-modal").dataset.entity=item.id;
  $("#character-story").hidden=false;
  $("#modal-download").hidden=true;
  $("#modal-play-theme").hidden=themeIndices.length===0;
  $("#modal-play-theme").textContent=selectedTheme===currentTrack&&!audio.paused?"Ⅱ PAUSE THEME":"▶ PLAY THEME";
  $("#wallpaper-modal").hidden=false;
  document.body.style.overflow="hidden";
  $(".modal-close").focus();
}
function makePlaceholderSvg(item){
  const name=item.name.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><defs><radialGradient id="glow"><stop stop-color="${item.glow}"/><stop offset="1" stop-color="#080808"/></radialGradient></defs><rect width="1600" height="900" fill="url(#glow)"/><path d="M0 690 150 390l130 260 195-420 220 475 180-370 190 420 180-470 210 430 145-260v445H0Z" fill="#050607" opacity=".8"/><path d="M740 255h120l35 140 85 270H620l92-270z" fill="#080809"/><ellipse cx="800" cy="280" rx="69" ry="86" fill="#101011"/><text x="60" y="80" fill="#db4550" font-family="monospace" font-size="24" letter-spacing="7">CF / GENERATED PLACEHOLDER</text><text x="60" y="832" fill="#eee" font-family="Arial,sans-serif" font-size="44" font-weight="700" letter-spacing="4">${name}</text><text x="60" y="870" fill="#c9898d" font-family="monospace" font-size="17" letter-spacing="4">ARCHIVE NODE 07 / VISUAL TREATMENT</text></svg>`;
}
function closePreview(){
  if($("#wallpaper-modal").hidden)return;
  $("#wallpaper-modal").hidden=true;
  $("#modal-content").classList.remove("story-mode");
  $("#character-story").hidden=true;
  delete $("#wallpaper-modal").dataset.entity;
  document.body.style.overflow="";
}
function downloadWallpaper(id){
  const item=artworks.find(art=>art.artworkId===id);
  if(!item)return;
  const link=document.createElement("a");
  let objectUrl="";
  if(item.image){
    link.href=item.image;
    const extension=item.image.slice(item.image.lastIndexOf(".")+1).toLowerCase();
    link.download=`${item.title.toLowerCase().replaceAll(/[^a-z0-9]+/g,"-")}.${extension}`;
  }else{
    objectUrl=URL.createObjectURL(new Blob([makePlaceholderSvg(item)],{type:"image/svg+xml"}));
    link.href=objectUrl;
    link.download=`${item.title.toLowerCase().replaceAll(/[^a-z0-9]+/g,"-")}.svg`;
  }
  document.body.append(link);
  link.click();
  link.remove();
  if(objectUrl)setTimeout(()=>URL.revokeObjectURL(objectUrl),1000);
  notify(`LOCAL ARTWORK READY: ${item.title}.`);
}

function setupNavigation(){
  document.addEventListener("click",event=>{
    const nav=event.target.closest('a[href^="#"]');
    if(nav){
      if(nav.hasAttribute("data-open-entity"))return;
      const id=nav.getAttribute("href").slice(1);
      if($(`#${id}`)?.classList.contains("page")){
        event.preventDefault();
        history.pushState(null,"",`#${id}`);
        setPage(id);
      }
    }
  });
  $(".menu-toggle").addEventListener("click",()=>{
    const open=$(".main-nav").classList.toggle("open");
    $(".menu-toggle").setAttribute("aria-expanded",String(open));
  });
  const initial=location.hash.slice(1);
  if($(`#${initial}`)?.classList.contains("page"))setPage(initial);
  window.addEventListener("popstate",()=>setPage(location.hash.slice(1)||"home"));
  window.addEventListener("hashchange",()=>setPage(location.hash.slice(1)||"home"));
}

document.addEventListener("click",event=>{
  if(event.target.closest(".enter-button"))playArchiveLaugh();
  const openEntity=event.target.closest("[data-open-entity]");
  if(openEntity){
    event.preventDefault();
    const item=entities.find(entity=>entity.id===openEntity.dataset.openEntity);
    if(item){activateEntityFile(item.id);openCharacterStory(item)}
    return;
  }
  const preview=event.target.closest("[data-preview]");
  if(preview){openPreview(preview.dataset.preview);return}
  const download=event.target.closest("[data-download]");
  if(download){downloadWallpaper(download.dataset.download);return}
  const note=event.target.closest("[data-entity-note]");
  if(note){const item=entities.find(entity=>entity.id===note.dataset.entityNote);notify(`CLASSIFIED NOTE: ${item.notes}`);return}
  const track=event.target.closest("[data-track]");
  if(track){playTrack(Number(track.dataset.track));return}
  const characterCard=event.target.closest(".case-card[data-entity],.entity-card[data-entity]");
  if(characterCard&&!event.target.closest("a,button,input,select,textarea,[role=button]")){
    const item=entities.find(entity=>entity.id===characterCard.dataset.entity);
    if(item){activateEntityFile(item.id);openCharacterStory(item)}
    return;
  }
  if(event.target.closest("[data-close-modal]"))closePreview();
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape")closePreview();
  const characterCard=event.target.closest(".case-card[data-entity],.entity-card[data-entity]");
  if(characterCard&&event.target===characterCard&&(event.key==="Enter"||event.key===" ")){
    event.preventDefault();
    const item=entities.find(entity=>entity.id===characterCard.dataset.entity);
    if(item){activateEntityFile(item.id);openCharacterStory(item)}
    return;
  }
  if((event.key==="Enter"||event.key===" ")&&event.target.matches("[data-track]")){
    event.preventDefault();
    playTrack(Number(event.target.dataset.track));
  }
});

$("#entity-search").addEventListener("input",renderEntities);
$("#threat-filter").addEventListener("change",renderEntities);
$("#wallpaper-categories").addEventListener("click",event=>{
  const button=event.target.closest("[data-category]");
  if(!button)return;
  $$(".filter-chip").forEach(item=>item.classList.toggle("selected",item===button));
  $$(".wallpaper-card").forEach(card=>card.hidden=button.dataset.category!=="all"&&card.dataset.category!==button.dataset.category);
});
backgroundToggle.addEventListener("click",toggleBackgroundMusic);
backgroundFileInput.addEventListener("change",event=>{
  loadBackgroundMusic(event.target.files[0]);
  event.target.value="";
});
backgroundAudio.addEventListener("play",updateBackgroundControl);
backgroundAudio.addEventListener("pause",updateBackgroundControl);
$("#theme-files").addEventListener("change",event=>loadThemeFiles(event.target.files));
$("#play-track").addEventListener("click",()=>playTrack(currentTrack<0?0:currentTrack));
$("#next-track").addEventListener("click",()=>playTrack(currentTrack+1));
$("#prev-track").addEventListener("click",()=>playTrack(currentTrack-1));
$("#mute-track").addEventListener("click",()=>{
  const muted=!audio.muted;
  audio.muted=muted;
  backgroundAudio.muted=muted;
  $("#mute-track").textContent=muted?"◖×)":"◖))";
  notify(muted?"PLAYBACK MUTED.":"PLAYBACK RESTORED.");
});
audio.addEventListener("timeupdate",()=>{
  const duration=audio.duration||0;
  $("#progress-fill").style.width=duration?`${audio.currentTime/duration*100}%`:"0%";
  $("#visualizer-time").textContent=`${formatTime(audio.currentTime)} / ${formatTime(duration)}`;
});
audio.addEventListener("loadedmetadata",()=>{
  $(`[data-duration="${currentTrack}"]`).textContent=formatTime(audio.duration);
  $("#visualizer-time").textContent=`${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
});
audio.addEventListener("ended",()=>{
  const next=(currentTrack+1)%themes.length;
  if(themeFiles.has(next))playTrack(next);
  else{stopAudio();resumeBackgroundMusic()}
});
$("#modal-download").addEventListener("click",event=>downloadWallpaper(event.currentTarget.dataset.download));
$("#modal-theme-select").addEventListener("change",()=>{
  const index=Number($("#modal-theme-select").value);
  $("#modal-play-theme").textContent=index===currentTrack&&!audio.paused?"Ⅱ PAUSE THEME":"▶ PLAY THEME";
});
$("#modal-play-theme").addEventListener("click",()=>{
  const selected=Number($("#modal-theme-select").value);
  const index=themes[selected]?.characterId===$("#wallpaper-modal").dataset.entity
    ? selected
    : themes.findIndex(track=>track.characterId===$("#wallpaper-modal").dataset.entity);
  if(index>=0)playTrack(index);
});
$("#unlock-record").addEventListener("click",()=>{
  notify("ACCESS REQUEST DENIED. CLEARANCE LEVEL 05 NOT FOUND.");
  $("#locked-record").classList.add("glitching");
  setTimeout(()=>$("#locked-record").classList.remove("glitching"),650);
});
let secretClicks=0,secretReset;
$("#secret-link").addEventListener("click",()=>{
  secretClicks++;
  clearTimeout(secretReset);
  if(secretClicks>=5){
    secretClicks=0;
    notify("HIDDEN FILE 00-000: YOU WERE NEVER SUPPOSED TO FIND THIS.");
    $("#locked-record").classList.add("glitching");
    setTimeout(()=>$("#locked-record").classList.remove("glitching"),650);
  }else secretReset=setTimeout(()=>secretClicks=0,5000);
});
setInterval(()=>{
  if(Math.random()<.14){
    const title=$(".hero h1");
    title.classList.add("glitching");
    setTimeout(()=>title.classList.remove("glitching"),500);
  }
},6200);
function scheduleStaticCorruption(first=false){
  const delay=first?4500+Math.random()*6000:9000+Math.random()*18000;
  setTimeout(()=>{
    if(document.visibilityState==="visible"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      document.body.classList.remove("static-corruption");
      void document.body.offsetWidth;
      document.body.classList.add("static-corruption");
      setTimeout(()=>document.body.classList.remove("static-corruption"),500);
    }
    scheduleStaticCorruption();
  },delay);
}
scheduleStaticCorruption(true);

renderHome();
renderEntities();
renderWallpapers();
renderPlaylist();
setupNavigation();
restoreSavedMusic();
