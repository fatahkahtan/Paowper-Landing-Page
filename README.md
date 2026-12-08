# Paowper.Booth — Landing Page Design Prototype

A design-first, interactive HTML/CSS/JavaScript landing page prototype for **Paowper.Booth** (Situbondo, Indonesia), built with plain HTML5, CSS3, and Vanilla JavaScript. All original asset folders are preserved untouched.

---

## How to Run Locally

1. **Direct file open:** Double-click `index.html` in `d:\Landing Page\index.html` to open it in any modern browser.
2. **Local static server (recommended for SVG/media/YouTube embed testing):**
   ```powershell
   npx -y serve .
   ```
   Or using Node.js:
   ```powershell
   node -e "const http=require('http'),fs=require('fs'),path=require('path');const m={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.webp':'image/webp'};http.createServer((q,s)=>{let f=path.join(process.cwd(),decodeURIComponent(q.url.split('?')[0])==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'Content-Type':m[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))"
   ```

---

## Creative Direction

- **Theme:** Premium Playful Editorial
- **Brand Palette:** Primary Navy `#003e58` & Deep Ink `#002636`, Warm Ivory `#faf6ef`, Cream `#efe4d1`, Soft Ice/Teal `#dfeef0` / `#85cbd1`.
- **Typography:** `Fraunces` (editorial display & italic emphasis) paired with `Plus Jakarta Sans` (clean UI, pricing, and body copy).

---

## Centralized Asset Mapping (`Logo/`, `UI Photo/`, YouTube Shorts)

### Logos
| Asset ID | Source Path | Section | Description |
| :--- | :--- | :--- | :--- |
| `BRAND_ICON_NAVY` | `Logo/Logo Icon Biru.svg` | Navbar & Footer | Navy circle with cream paw-camera mark |
| `BRAND_ICON_CREAM` | `Logo/Logo Icon cream.svg` | Hero Stamp & Final CTA | Cream circle with navy paw-camera mark |

### Section Photos (`UI Photo/1.webp` – `10.webp`)
| Order | Asset ID | Source Path | Section | Ratio | Description |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | `HERO_MAIN_01` | `UI Photo/1.webp` | Hero Collage (Main) | 4:5 | Couple in white attire against green wall |
| 2 | `HERO_COLLAGE_02` | `UI Photo/2.webp` | Hero Collage (Top Right) | 4:3 | Event crew with headsets & newlyweds at twilight |
| 3 | `HERO_COLLAGE_03` | `UI Photo/3.webp` | Hero Collage (Bottom Right) | 1:1 | Bride & bridesmaids under white garden drapes |
| 4 | `CLASSIC_SERVICE_01` | `UI Photo/4.webp` | Services (Paowper Classic) | 4:5 | Real Classic photobooth box in action with guests |
| 5 | `MINGLE_SERVICE_01` | `UI Photo/5.webp` | Services (Mingle Photobooth) | 4:5 | Handheld Canon DSLR + Godox flash + iPad rig |
| 6 | `EXPERIENCE_QUALITY_01` | `UI Photo/6.webp` | Experience (01 / Quality) | 16:10 | Couple at twilight by the sea |
| 7 | `EXPERIENCE_INTERACTION_01` | `UI Photo/7.webp` | Experience (02 / Interaction) | 16:10 | Groom & friends with colorful sunglasses |
| 8 | `EXPERIENCE_FRAME_01` | `UI Photo/8.webp` | Experience (03 / Photo Strips) | 4:4.6 | Fanned physical Paowper.Booth photo strips |
| 9 | `EXPERIENCE_PRINT_01` | `UI Photo/9.webp` | Experience (04 / Custom Frames) | 4:4.6 | Custom printed frames & strips |
| 10 | `EXPERIENCE_DIGITAL_01` | `UI Photo/10.webp` | Experience (05 / Digital Access) | 16:10 | Smiling family in front of red sequin backdrop |

### YouTube Shorts (`#video`)
1. `oLJO7Hlb4LA` — **Video Wedding Jawa** (`https://youtube.com/shorts/oLJO7Hlb4LA`)
2. `32CxbyLVKtY` — **Video Garden Party** (`https://youtube.com/shorts/32CxbyLVKtY`)
3. `h3jVP1XalP8` — **The events end, the memories stay** (`https://youtube.com/shorts/h3jVP1XalP8`)

### Portfolio Grid (`#portfolio` — 14 items from `UI Photo/`)
1. `UI Photo/Bride1 (1).webp` (Featured, `Bride`)
2. `UI Photo/Maids (1).webp` (`Bridesmaids`)
3. `UI Photo/Rame (1).webp` (`Rame-rame`)
4. `UI Photo/Bride1 (2).webp` (`Bride`)
5. `UI Photo/Maids (2).webp` (`Bridesmaids`)
6. `UI Photo/Rame (2).webp` (`Rame-rame`)
7. `UI Photo/Bride1 (3).webp` (`Bride`)
8. `UI Photo/Maids (3).webp` (`Bridesmaids`)
9. `UI Photo/Rame (3).webp` (`Rame-rame`)
10. `UI Photo/Bride1 (4).webp` (`Bride`)
11. `UI Photo/Maids (4).webp` (`Bridesmaids`)
12. `UI Photo/Bride1 (5).webp` (`Bride`)
13. `UI Photo/Maids (5).webp` (`Bridesmaids`)
14. `UI Photo/Maids (6).webp` (`Bridesmaids`)
