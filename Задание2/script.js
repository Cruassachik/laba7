const codeSamples={
 upload:`// Upload an image to the "avatars" bucket\nconst spaceCat = event.target.files[0]\n\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .upload('space-cat.png', spaceCat)`,
 list:`// List all the files in the "avatars" bucket\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .list()`,
 move:`// Move and rename files\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .move('public/space-cat.png', 'private/space-cat.png')`,
 delete:`// Delete a list of files\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .remove(['avatar1.png', 'avatar2.png'])`,
 download:`// Download the "space-cat.png" image\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .download('space-cat.png')`
};
const policySamples={
 bucket:{code:`create policy "Public Access"\non storage.objects\nfor all\nusing ( bucket_id = 'avatars' );`,description:"This will allow any user access to the bucket named 'avatars'. Allow public CRUD access to a bucket."},
 folder:{code:`create policy "Public access to a folder"\non storage.objects\nfor all\nusing (\n  bucket_id = 'avatars'\n  and (storage.foldername(name))[1] = 'public'\n);`,description:"This will allow any user access to the folder named 'public' in the bucket 'avatars'."},
 authenticated:{code:`create policy "Logged in access"\non storage.objects\nfor all\nusing (\n  bucket_id = 'avatars'\n  and auth.role() = 'authenticated'\n);`,description:"This will allow any authenticated user access to a folder in the 'avatars' bucket."},
 individual:{code:`create policy "Individual access"\non storage.objects\nfor all\nusing (\n  bucket_id = 'avatars'\n  and name = 'folder/only_uid.jpg'\n  and auth.uid() = 'd8c7bce9-cfeb-497b-bd61-e66ce2cbdaa2'\n);`,description:"This will allow a specific user, based on their UID, access to a particular file."}
};
const codeBox=document.querySelector('#code-example');
document.querySelectorAll('.code-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.code-tab').forEach(x=>x.classList.remove('active'));btn.classList.add('active');codeBox.textContent=codeSamples[btn.dataset.code];}));
document.querySelectorAll('.policy-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.policy-tab').forEach(x=>x.classList.remove('active'));btn.classList.add('active');const item=policySamples[btn.dataset.policy];document.querySelector('#policy-example').textContent=item.code;document.querySelector('#policy-description').textContent=item.description;}));
async function copyText(text,button){try{await navigator.clipboard.writeText(text);const old=button.innerHTML;button.innerHTML='<i class="fa-solid fa-check"></i> Copied';setTimeout(()=>button.innerHTML=old,1400);}catch{button.innerHTML='<i class="fa-solid fa-triangle-exclamation"></i> Select text';}}
document.querySelectorAll('.copy-btn').forEach(btn=>btn.addEventListener('click',()=>{const target=btn.classList.contains('policy-copy')?document.querySelector('#policy-example'):codeBox;copyText(target.textContent,btn);}));
const menu=document.querySelector('.menu-toggle');menu.addEventListener('click',()=>{const nav=document.querySelector('.main-nav');const visible=nav.style.display==='flex';nav.style.display=visible?'none':'flex';nav.style.position=visible?'':'absolute';nav.style.top=visible?'':'60px';nav.style.left=visible?'':'0';nav.style.right=visible?'':'0';nav.style.padding=visible?'':'18px 22px';nav.style.background=visible?'':'#202321';nav.style.flexDirection=visible?'':'column';});
