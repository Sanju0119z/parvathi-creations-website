const { test, expect } = require("@playwright/test");

const initialRows = [{"id":"admin-design-1","name":"Existing Maggam Blouse","category":"Maggam Work","description":"Existing description","design_code":"PC-ADMIN-01","price":"1800","image_url":"http://127.0.0.1:4173/tests/fixtures/mock-design.svg","image_urls":["http://127.0.0.1:4173/tests/fixtures/mock-design.svg"],"featured":"false","hidden":false,"created_at":"2026-12-27T10:00:00.000Z"}];
const mockSdk = "(() => {\n const rows=[{\"id\":\"admin-design-1\",\"name\":\"Existing Maggam Blouse\",\"category\":\"Maggam Work\",\"description\":\"Existing description\",\"design_code\":\"PC-ADMIN-01\",\"price\":\"1800\",\"image_url\":\"http://127.0.0.1:4173/tests/fixtures/mock-design.svg\",\"image_urls\":[\"http://127.0.0.1:4173/tests/fixtures/mock-design.svg\"],\"featured\":\"false\",\"hidden\":false,\"created_at\":\"2026-12-27T10:00:00.000Z\"}], uploads=[], updates=[], removals=[]; let authCallback=null;\n window.__adminMockState={rows,uploads,updates,removals};\n window.supabase={createClient:()=>({\n  auth:{\n   onAuthStateChange:cb=>{authCallback=cb;setTimeout(()=>cb(\"INITIAL_SESSION\",null),0);return {data:{subscription:{unsubscribe(){}}}};},\n   signInWithPassword:async({email})=>{const user=email===\"owner@example.test\"?{id:\"350e07e1-28be-4a67-8db5-2243a2dc4812\",email}:{id:\"not-an-approved-admin\",email};const session={user,access_token:\"mock-token\"};if(authCallback)setTimeout(()=>authCallback(\"SIGNED_IN\",session),0);return {data:{session},error:null};},\n   signOut:async()=>{if(authCallback)setTimeout(()=>authCallback(\"SIGNED_OUT\",null),0);return {error:null};}\n  },\n  from:table=>{\n   if(table===\"design_interactions\"){const q={select(){return q;},order(){return q;},limit:async()=>({data:[],error:null})};return q;}\n   return {\n    select(){return this;},order(){return this;},\n    abortSignal:async()=>({data:rows.map(row=>({...row,image_urls:[...(row.image_urls||[])]})),error:null}),\n    insert:async payload=>{(Array.isArray(payload)?payload:[payload]).forEach((item,index)=>rows.push({id:\"created-\"+(rows.length+index+1),hidden:false,created_at:new Date().toISOString(),...item}));return {error:null};},\n    update:payload=>({eq:async(_field,id)=>{updates.push({id,payload});const row=rows.find(item=>item.id===id);if(row)Object.assign(row,payload);return {error:null};}}),\n    delete:()=>({eq:async(_field,id)=>{const index=rows.findIndex(item=>item.id===id);if(index>=0)rows.splice(index,1);return {error:null};}})\n   };\n  },\n  storage:{from:()=>({upload:async(path,file,options)=>{uploads.push({path,size:file.size,type:file.type,options});return {error:null};},getPublicUrl:path=>({data:{publicUrl:\"https://mock-storage.example/\"+path}}),remove:async paths=>{removals.push(...paths);return {error:null};}})}\n })};\n})();";
const mockCropper = "window.Cropper=class{constructor(image,options){this.image=image;this.options=options;window.__cropperCreated=true;}destroy(){}setAspectRatio(value){window.__cropAspect=value;}rotate(value){window.__cropRotation=(window.__cropRotation||0)+value;}reset(){}getCroppedCanvas(){const c=document.createElement(\"canvas\");c.width=12;c.height=12;const x=c.getContext(\"2d\");x.fillStyle=\"#8b2945\";x.fillRect(0,0,12,12);return c;}};";

async function openAdmin(page) {
  await page.route("https://cdn.jsdelivr.net/npm/@supabase/**", route => route.fulfill({status:200,contentType:"application/javascript",body:mockSdk}));
  await page.route("https://unpkg.com/@supabase/**", route => route.fulfill({status:200,contentType:"application/javascript",body:mockSdk}));
  await page.route("https://cdn.jsdelivr.net/npm/cropperjs/**", route => route.fulfill({status:200,contentType:"application/javascript",body:mockCropper}));
  await page.route("https://unpkg.com/cropperjs/**", route => route.fulfill({status:200,contentType:"application/javascript",body:mockCropper}));
  await page.route("https://fonts.googleapis.com/**", route => route.abort());
  await page.goto("/admin.html", {waitUntil:"domcontentloaded"});
}
async function loginAsOwner(page) {
  await page.locator("#loginEmail").fill("owner@example.test");
  await page.locator("#loginPassword").fill("mock-password");
  await page.locator("#loginForm button[type=submit]").click();
  await expect(page.locator("#adminSection")).toBeVisible();
  await expect(page.locator("#designTableBody tr")).toHaveCount(1);
}
function tinyPng(name) {
  const base64="iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAEUlEQVR4nGNoUrb5D8IMMAYAQHIHgVWUJP8AAAAASUVORK5CYII=";
  return {name,mimeType:"image/png",buffer:Buffer.from(base64,"base64")};
}

test("unauthorized account cannot open the admin dashboard", async ({page}) => {
  await openAdmin(page);
  await page.locator("#loginEmail").fill("visitor@example.test");
  await page.locator("#loginPassword").fill("mock-password");
  await page.locator("#loginForm button[type=submit]").click();
  await expect(page.locator("#adminSection")).toBeHidden();
  await expect(page.locator("#loginMessage")).toContainText("not approved");
});

test("owner can upload a multi-photo design and select the cover photo", async ({page}) => {
  await openAdmin(page); await loginAsOwner(page);
  await page.locator("#designName").fill("Automated Test Bridal Blouse");
  await page.locator("#designCategory").selectOption("Blouse Designs");
  await page.locator("#designPrice").fill("2750");
  await page.locator("#designDescription").fill("Automated admin upload test");
  await page.locator("#designImage").setInputFiles([tinyPng("front.png"),tinyPng("back.png")]);
  await expect(page.locator("#multiImagePreview .multi-image-item")).toHaveCount(2);
  await page.locator("#multiImagePreview .multi-image-item").nth(1).locator("input[type=radio]").check();
  await page.locator("#designForm button[type=submit]").click();
  await expect(page.locator("#adminMessage")).toContainText("Design uploaded successfully");
  await expect.poll(()=>page.evaluate(()=>window.__adminMockState.uploads.length)).toBe(2);
  const created=await page.evaluate(()=>window.__adminMockState.rows.find(row=>row.name==="Automated Test Bridal Blouse"));
  expect(created).toBeTruthy(); expect(created.image_urls).toHaveLength(2);
  expect(created.image_url).toBe(created.image_urls[0]); expect(created.featured).toBe("false");
  const uploads=await page.evaluate(()=>window.__adminMockState.uploads);
  expect(uploads.every(file=>file.type==="image/jpeg"&&file.size>0&&file.size<=8*1024*1024)).toBeTruthy();
});

test("editing a design without new photos preserves its saved images", async ({page}) => {
  await openAdmin(page); await loginAsOwner(page);
  await page.locator("#designTableBody tr").getByRole("button",{name:"Edit"}).click();
  await expect(page.locator("#multiImagePreview .multi-image-item")).toHaveCount(1);
  await page.locator("#designName").fill("Existing Blouse Updated");
  await page.locator("#designForm button[type=submit]").click();
  await expect(page.locator("#adminMessage")).toContainText("Design updated successfully");
  const state=await page.evaluate(()=>window.__adminMockState);
  expect(state.uploads).toHaveLength(0); expect(state.updates).toHaveLength(1);
  expect(state.updates[0].payload.image_url).toBe(initialRows[0].image_url);
  expect(state.updates[0].payload.image_urls).toEqual(initialRows[0].image_urls);
});

test("photo editor opens, applies crop and filter, and retains edited selection", async ({page}) => {
  await openAdmin(page); await loginAsOwner(page);
  await page.locator("#designName").fill("Photo Editor Test");
  await page.locator("#designCategory").selectOption("Maggam Work");
  await page.locator("#designImage").setInputFiles(tinyPng("editor-test.png"));
  await page.locator("#multiImagePreview .multi-image-item button").filter({hasText:"Edit, Crop & Filter"}).click();
  await expect(page.locator("#photoEditorBackdrop")).toHaveClass(/open/);
  await expect.poll(()=>page.evaluate(()=>window.__cropperCreated===true)).toBeTruthy();
  await page.locator("#photoAspect").selectOption("1");
  await page.locator("#photoFilter").selectOption("warm");
  await page.locator("#photoRotateRight").click();
  await page.locator("#photoEditorApply").click();
  await expect(page.locator("#photoEditorBackdrop")).not.toHaveClass(/open/);
  await expect(page.locator("#multiImagePreview .multi-image-item")).toHaveCount(1);
  await expect(page.locator("#adminMessage")).toContainText("Photo edit applied");
  expect(await page.locator("#multiImagePreview .multi-image-item img").getAttribute("src")).toContain("blob:");
});

test("logout returns to login and hides the dashboard", async ({page}) => {
  await openAdmin(page); await loginAsOwner(page);
  await page.locator("#logoutBtn").click();
  await expect(page.locator("#adminSection")).toBeHidden();
  await expect(page.locator("#loginSection")).toBeVisible();
});
