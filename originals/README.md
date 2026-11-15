# High-Resolution Architectural Renders (Master Copies)

This directory is intended for your original, uncompressed architectural renders (4K/8K, TIFF, raw PNG, PSD, EXR).
It is configured in `.gitignore` so raw master files are kept safe locally without bloating your Git repository or web deployment.

---

## Recommended Workflow for Replacing Placeholders

### 1. Store Master Renders Here
Keep your uncompressed project files organized in folders, for example:
```
originals/
  ├── hero/
  │   └── homepage-hero-master.png
  ├── studio/
  │   ├── portrait-master.tiff
  │   └── studio-workspace-master.png
  └── projects/
      ├── urban-residence/
      │   ├── 01-living-room-4k.png
      │   ├── 02-kitchen-4k.png
      │   └── ...
      └── [project-slug]/
```

---

### 2. Export & Optimize for Web
When exporting from Photoshop, Lightroom, 3ds Max / Corona / V-Ray, Blender, or web tools (e.g., Squoosh.app):

| Target Placement | Recommended Format | Recommended Dimensions | Quality | Target File Size |
| :--- | :--- | :--- | :--- | :--- |
| **Homepage Hero** | WebP (or AVIF) | `1920 × 1080` (or `1920 × 1280`) | 82–85% | 180 KB – 350 KB |
| **Project Hero (Case Study)** | WebP | `1600 × 1067` (3:2) or `1600 × 900` (16:9) | 82–85% | 150 KB – 250 KB |
| **Gallery Images (Lightbox)** | WebP | `1200 × 800` (3:2) | 80–84% | 80 KB – 160 KB |
| **Studio / Philosophy Photos** | WebP | `1200 × 1500` (4:5 vertical) | 82–85% | 120 KB – 200 KB |

---

### 3. Place Web Versions in `public/images/`
Copy the optimized web files to:
- `public/images/hero.webp` (or `.png`)
- `public/images/philosophy.webp`
- `public/images/studio.webp`
- `public/images/studio-2.webp`
- `public/images/projects/[project-slug]/...` (or update paths in `src/data/projects.ts`)

---

### 4. Update Project Metadata
In `src/data/projects.ts`, simply point `heroImage.src` and `galleryImages[].src` to your new web images.
All images will automatically benefit from:
- Aspect-ratio containers (zero Cumulative Layout Shift)
- Browser-native lazy loading (below the fold)
- Priority preloading (above the fold hero)
- Edge CDN caching through Cloudflare Pages
