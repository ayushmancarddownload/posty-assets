# posty-assets  (Posty ki photos ka alag repo)

Is repo me **sirf photos** rehti hain. Posty site ka code alag repo me hai, isliye wo repo halka rehta hai.
Ek repo bhar jaye to **naya repo** bana kar uska naam `assets-repos.json` me likh do -- site saare repos ki photos khud dikhane lagti hai.

## Folder kaise bane
```
posters/
  good-morning/   <- folder ka naam hi category ban jata hai  (Good Morning)
  love/
  bhakti/
  koi-nayi-category/   <- naya folder = nayi category (apne aap site par aa jati hai)
backgrounds/      <- profile banner ke background images (optional)
```
- Folder ke naam me `-` ya `_` ho to site par space ban jata hai (`good-morning` -> `Good Morning`).
- `posters/` ke seedhe andar daali gayi photo "Trending" category me jati hai.
- Alag-alag repos me **ek hi naam ka folder** ho to site par wo ek hi category me mil jata hai.

## Nayi photo kaise daalein
1. GitHub par is repo ke `posters/<category>/` folder me jao.
2. **Add file -> Upload files** se photos daalo, **Commit changes** dabao.
3. 1-2 minute me **Actions** tab me hara tick aayega. Uske baad photos site par apne aap dikhne lagti hain. **Main site ko dobara deploy karne ki zaroorat nahi.**

## Naya photo-repo kaise banayein (jab ye bhar jaye)
1. `posty-assets-template` se naya **public** repo banao (naam jaise `posty-assets-2`, `posty-assets-3`).
   Template na ho to is repo ki files (workflow + scripts) copy kar lo.
2. Naye repo me **Settings -> Pages -> Source: GitHub Actions** chuno.
3. Photos upload karo. **Actions** me hara tick aane do.
4. Check karo: `https://<username>.github.io/posty-assets-2/posters.json` khulna chahiye.
5. **Main Posty repo** ki `public/assets-repos.json` kholo aur `repos` list me naam jod do:
   ```json
   { "username": "ayushmancarddownload", "repos": ["posty-assets", "posty-assets-2"] }
   ```
   (Doosre account ka repo ho to poora link likho, jaise `"https://dusra-user.github.io/photos/"`.)
6. Main repo me commit karte hi site 2-3 minute me naya repo bhi padhne lagti hai.

## Zaroori limits (GitHub ke niyam)
- Browser se ek baar me **100 files** aur har file **25 MB** se chhoti upload hoti hai.
- Har repo ki GitHub Pages limit **1 GB** hai. Photos ko pehle chhota karo (**1080 px width, JPG/WebP, 150-300 KB**). Isse ek repo me ~3000+ posters aa jate hain.
- Repos ki ginti par GitHub ki koi limit nahi, par har repo ka ek alag `posters.json` site ko laana padta hai. **10 se zyada repos** ho to site thodi slow ho sakti hai (tab batana, ek combined list bana denge).
