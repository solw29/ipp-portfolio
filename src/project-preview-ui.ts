/** Progressive enhancement: each preview trigger keeps a working detail-page URL. */
export function initProjectPreviews() {
 const dialog=document.querySelector<HTMLDialogElement>('#project-preview');
 const content=dialog?.querySelector<HTMLElement>('[data-preview-content]');
 const shell=dialog?.querySelector<HTMLElement>('.project-preview-shell');
 if(!dialog || !content || !shell || typeof dialog.showModal!=='function')return;
 let opener:HTMLElement|null=null;
 const pointerNodes=[...document.querySelectorAll<HTMLElement>('#cursor-trail,#custom-cursor')];
 const originalParents=pointerNodes.map(node=>({node,parent:node.parentNode,next:node.nextSibling}));
 function open(slug:string,trigger:HTMLElement|null) {
  const template=[...document.querySelectorAll<HTMLTemplateElement>('template[data-project-preview-content]')].find(t=>t.dataset.projectPreviewContent===slug);
  if(!template || dialog!.open)return;
  opener=trigger;
  content!.replaceChildren(template.content.cloneNode(true));
  dialog!.dataset.project=slug;
  // The native dialog is in the top layer; keep the existing cursor above its content.
  pointerNodes.forEach(node=>dialog!.append(node));
  document.documentElement.classList.add('project-preview-open');
  dialog!.showModal();
  shell!.scrollTop=0;
 }
 document.addEventListener('click',event=>{
  if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element))return;
  const anchor=event.target.closest<HTMLAnchorElement>('a[data-project-preview]');
  if(anchor){event.preventDefault();open(anchor.dataset.projectPreview!,anchor);return;}
  const card=event.target.closest<HTMLElement>('.project-card[data-project]');
  if(!card || event.target.closest('a,button,input,select,textarea') || !getSelection()?.isCollapsed)return;
  open(card.dataset.project!,card.querySelector<HTMLAnchorElement>('[data-project-title]'));
 });
 function restore() {
  originalParents.forEach(({node,parent,next})=>parent?.insertBefore(node,next?.parentNode===parent?next:null));
  document.documentElement.classList.remove('project-preview-open');
  content!.replaceChildren();
  delete dialog!.dataset.project;
  const target=opener;opener=null;
  target?.focus({preventScroll:true});
 }
 function close() {dialog!.close();restore();}
 dialog.addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const controls=[...dialog.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length>0);
  const first=controls[0],last=controls.at(-1);
  if(event.shiftKey && (document.activeElement===first || document.activeElement===dialog)){
   event.preventDefault();last?.focus({preventScroll:false});
  }else if(!event.shiftKey && document.activeElement===last){
   event.preventDefault();first?.focus({preventScroll:false});
  }
 });
 dialog.querySelector('.project-preview-close')?.addEventListener('click',close);
 dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
 dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const rect=dialog.getBoundingClientRect();
  if(event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom)close();
 });
 dialog.addEventListener('close',()=>{if(!dialog.open && dialog.dataset.project)restore();});
}
