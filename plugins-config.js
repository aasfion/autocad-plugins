/**
 * aasfion AutoCAD Plugins — Single Configuration File
 * ---------------------------------------------------
 * Edit this file to update prices, checkout links, AutoCAD versions,
 * or add YouTube demo links later. No HTML changes needed.
 *
 * Payment links:
 *   - globalCheckoutUrl : Paste your Dodo Payments (or Gumroad) checkout link (USD, cards/wallets)
 *   - indiaCheckoutUrl  : Paste your Dodo Payments checkout link (INR, UPI/NetBanking/cards)
 *
 * Demo videos:
 *   - youtubeUrl        : Paste a YouTube video URL (e.g. "https://youtu.be/VIDEO_ID").
 *                         The "Watch Demo" button activates automatically once filled in.
 *
 * Visibility:
 *   - visibility        : "show"        — display and allow purchase (default if omitted)
 *                         "coming-soon" — display card & specs with a "Coming Soon" badge (no buy buttons)
 *                         "hide"        — completely hide the plugin from the site
 *
 * Security reminder:
 *   Do NOT host paid .zip / .lsp / .bundle files inside this public GitHub Pages repo.
 *   Deliver paid files securely through Dodo Payments (Global & India) or Gumroad.
 */

window.SITE_CONFIG = {
  brandName: "aasfion",
  tagline: "AutoCAD Plugins & Workflow Automation",
  // Obfuscated email assembly helps reduce basic scraper spam
  contactUser: "aasfion",
  contactDomain: "gmail.com",
  youtubeChannelUrl: "https://www.youtube.com/@aasfion170",
  copyrightYear: 2026,
  defaultCompatibility: "AutoCAD Full (Windows)",
  currencyNote: "Prices shown are sample placeholders — update them in plugins-config.js before launch."
};

window.PLUGINS_DATA = [
  {
    id: "3d-to-2d-basic",
    visibility: "show", // "show" "hide" "coming-soon"
    name: "3D to 2D Views",
    category: "View",
    version: "v0.0",
    command: "3DTO2D",
    priceUSD: 20,
    priceINR: 1800,
    // Add your real payment URLs below when ready:
    globalCheckoutUrl: "https://test.checkout.dodopayments.com/buy/pdt_0Nuq6MpKnOMkQg23XIDeB?quantity=1",
    indiaCheckoutUrl: "https://test.checkout.dodopayments.com/buy/pdt_0Nuq6MpKnOMkQg23XIDeB?quantity=1",
    youtubeUrl: "",
    shortDescription:
      "Quickly convert AutoCAD 3D models into aligned 2D Top, Front, Left/Right, and optional Isometric views with an interactive preview, automatic hidden lines, center marks, smart dimensions, projection symbols, and material weight calculation.",
    highlights: [
      "• One-command 3D to 2D: Select any 3D solid, surface, mesh, or block and place aligned 2D views at a single insertion point (3DTO2D / VIEWS2D).",
      "• Interactive Preview Dialog: Pan, zoom, switch views/standards, adjust spacing and scale, and inspect results live before inserting into ModelSpace.",
      "• Shop-Ready Drafting Output: Automatic hidden-line removal, collinear overlap merging, center marks & centerlines, layer lineweights, and auto-scaled HIDDEN / CENTER linetypes.",
      "• Smart Non-Overlapping Dimensions: Overall Width/Height, hole-position & step chain dimensions, plus grouped R / Ø callouts (e.g., 4x R10, 4x Ø12).",
      "• Built-in Material & Weight Calculator: 18 engineering materials + custom density with optional drawing weight note."
    ],
    details:
      " 3DTO2D is a fast, practical AutoCAD plugin designed to eliminate manual FLATSHOT cleanup and repetitive 2D layout work. Select one or more 3D objects, review your aligned drawing views inside the interactive dark CAD preview viewport, tweak your settings in real time, and click your exact insertion point in ModelSpace with full OSNAP/ORTHO support. \nEvery view is generated using B-Rep curve extraction (preserving true lines, arcs, and circles), silhouette edge detection, and spatial-grid hidden-line removal. Collinear overlapping lines are automatically merged so visible edges cleanly override hidden edges with zero duplicate stacked lines. Views are organized on dedicated, plot-ready layers (2D_VISIBLE, 2D_HIDDEN, 2D_CENTER, 2D_DIMS, 2D_LABELS) with standard lineweights and automatic linetype dash scaling based on part size and LTSCALE.",
    features: [
      "• Supported 3D Entities: Solid3d, Surface, Body, Region, SubDMesh, PolyFaceMesh, PolygonMesh, 3DFace,  BlockReference, and Curve.",
      "• Views & Projection Standards:",
      "   • Top, Front, selectable Left or Right side view, and optional Isometric view (automatically matched to SE or SW orientation).",
      "   • Supports Third Angle (ASME) and First Angle (ISO) layouts with matching cone-and-circles projection angle symbol.",
      "• Drafting Geometry & Cleanup:",
      "   • Exact B-Rep circular arcs and circles preserved (not faceted into polylines).",
      "   • Curved-surface silhouette generation and hidden-line removal (HLR).",
      "   • Collinear overlap merging (visible always takes priority over hidden).",
      "   • Automatic + center marks on face-on holes and axis centerlines on edge-on holes/cylinders/counterbores.",
      "   • Clean isometric view (hidden lines omitted on isometric).",
      "• Dimensions & Annotations:",
      "   • Overall Width/Height linear dimensions per orthographic view.",
      "   • Optional hole-position & step chain dimensions on the inner tier.",
      "   • Non-overlapping Radius (R) and Diameter (Ø) callouts with repeated feature grouping (4x R10, 4x Ø12).",
      "   • Centered view title labels and optional Material & Weight annotation note.",
      "• Material & Weight Calculator:",
      "   • 18 built-in engineering materials (Steel, Stainless 304/316, Aluminum 6061, Cast Iron, Copper, Brass, Bronze, Titanium, Zinc, ABS, Nylon, PC, Acrylic, Glass, Concrete, Pine, Oak) + Custom Density.",
      "   • Supports mm (default), cm, m, in, and ft; exact volume for Solid3d, estimated volume for meshes.",
      "• Output & Workflow:",
      "   • Pan/zoom interactive preview with alignment guides and insertion crosshair (Bottom-Left or Center anchor).",
      "   • Customizable scale, view spacing, layer names, and optional Group Each View as Block.",
      "   • Automatic plot lineweights (0.35 mm visible, 0.18 mm hidden/center/dims, 0.25 mm labels) and automatic HIDDEN/CENTER linetype scaling.",
      "   • Remembers your dialog selections across runs within the AutoCAD session.",
      "• Compatibility: AutoCAD 2022+ (64-bit, .NET Framework 4.8 compatible).",
    ],
    compatibility: "AutoCAD (Windows)",
    packageFormat: "Digital Download (.zip)",
    images: [
      {
        src: "assets/images/ui 3dto2d.png",
        alt: "3D to 2D Views",
        caption: "3D to 2D Views UI with preview"
      }
    ]
  },
  {
    id: "multi-page-print",
    visibility: "coming-soon", // "show" "hide"
    name: "Multi Page Print",
    category: "Batch & Print",
    version: "v1.4",
    command: "GUI Dialog",
    priceUSD: 19,
    priceINR: 799,
    // Add your real payment URLs below when ready:
    globalCheckoutUrl: "",
    indiaCheckoutUrl: "",
    youtubeUrl: "",
    shortDescription:
      "Batch export multiple drawing sheets to PDF in one click by selecting your border block, printer, paper size, and plot style.",
    highlights: [
      "Select border block to detect pages automatically",
      "Choose printer (.pc3), paper size, and plot style (.ctb)",
      "Custom PDF starting number with Portrait or Landscape layout"
    ],
    details:
      "Stop plotting sheets one by one. Multi Page Print scans your selected border block, lists every detected page in order, and exports them directly to PDF using your preferred printer configuration, paper size, and plot style table.",
    features: [
      "Works with standard plotters like DWG To PDF.pc3",
      "Supports custom paper sizes (e.g., ISO full bleed A4) and .ctb plot styles (e.g., monochrome.ctb)",
      "Set a custom PDF starting number for sequential sheet outputs",
      "Preview the detected page list before printing",
      "Switch easily between Portrait and Landscape orientation"
    ],
    compatibility: "AutoCAD (Windows)",
    packageFormat: "Digital Download (.zip)",
    images: [
      {
        src: "assets/images/multi-page-print.png",
        alt: "Multi Page Print version 1.4 dialog showing printer, paper size, plot style, border block selection, page list, and PDF export controls",
        caption: "Multi Page Print v1.4 dialog"
      }
    ]
  },  
  {
    id: "rail-post",
    visibility: "coming-soon", // "show" "hide"
    name: "Rail Post",
    category: "Drafting & Detailing",
    version: "v1.0",
    command: "RPP",
    priceUSD: 29,
    priceINR: 1299,
    globalCheckoutUrl: "https://test.checkout.dodopayments.com/buy/pdt_0NuVaQEuyfFnulM3ZMahS?quantity=1&redirect_url=https://aasfion.github.io%2Fautocad-plugins%2F&showDiscounts=false",
    indiaCheckoutUrl: "https://test.checkout.dodopayments.com/buy/pdt_0NuVaQEuyfFnulM3ZMahS?quantity=1&redirect_url=https://aasfion.github.io%2Fautocad-plugins%2F&showDiscounts=false",
    youtubeUrl: "",
    shortDescription:
      "Automatically generate rail posts, top/middle/bottom rails, pickets, and base plates along straight or sloped polylines.",
    highlights: [
      "Works along flat, angled, and multi-segment base polylines",
      "Auto-calculates post count, picket count, and exact spacing",
      "Configurable rail sizes, embedment depth, and base plates"
    ],
    details:
      "Built for fast railing detailing in AutoCAD. Select a base polyline, enter your post/rail/picket sizes and maximum gaps, and let the plugin calculate exact equal spacing and draw the complete railing elevation with base plates—including ramps and sloped transitions.",
    features: [
      "Custom sizes for Post, Top Rail, Middle Rail, and Bottom Rail (with same-size lock option)",
      "Fractional and decimal input support (e.g., 1/4\" pickets, 5/8\" base plates)",
      "Optional frame center line generation",
      "Max post gap and max picket gap rules with live calculated counts",
      "Supports gap calculation based on reference line",
      "Top, Middle, Bottom surface levels, Embedment Depth, and Base Plate Width/Height",
      "Follows straight, sloped, and stepped base polylines seamlessly"
    ],
    compatibility: "AutoCAD (Windows)",
    packageFormat: "Digital Download (.zip)",
    images: [
      {
        src: "assets/images/rail-post-1.png",
        alt: "Rail Post and Pickets dialog in AutoCAD generating dimensioned straight railing with posts, rails, pickets, and base plates",
        caption: "RPP dialog & generated straight railing"
      },
      {
        src: "assets/images/rail-post-2.png",
        alt: "Completed sloped and stepped railing generated along a multi-segment base polyline in AutoCAD",
        caption: "Multi-segment & sloped base polyline result"
      }
    ]
  },
  {
    id: "trim-line-inside-box",
    visibility: "coming-soon", // "show" "hide"
    name: "Trim Line Inside Box",
    category: "Drafting & Cleanup",
    version: "v1.0",
    command: "GUI / LISP",
    priceUSD: 12,
    priceINR: 499,
    globalCheckoutUrl: "",
    indiaCheckoutUrl: "",
    youtubeUrl: "",
    shortDescription:
      "Instantly trim lines falling inside closed polygonal boundaries while keeping all exterior line segments untouched.",
    highlights: [
      "Handles triangles, quads, and irregular concave polygons",
      "Keeps exterior line segments clean and accurate",
      "Saves time compared to manual trimming"
    ],
    details:
      "Clean up cluttered CAD drawings in seconds. Trim Line Inside Box detects intersections against closed boundary shapes—including angled, triangular, and L-shaped polygons—and removes only the segments inside each boundary while preserving everything outside.",
    features: [
      "Works with closed irregular and multi-sided polygon boundaries",
      "Handles concave shapes such as L-shaped cutouts cleanly",
      "Preserves exterior line segments accurately at boundary edges",
      "Speeds up repetitive hatching, masking, and cleanup workflows"
    ],
    compatibility: "AutoCAD (Windows)",
    packageFormat: "Digital Download (.zip)",
    images: [
      {
        src: "assets/images/trim-line-inside-box.png",
        alt: "Trim Line Inside Box result showing red lines cleanly trimmed outside triangular, quadrilateral, and L-shaped closed white boundaries",
        caption: "Lines trimmed cleanly against irregular closed boundaries"
      }
    ]
  },
  {
    id: "update-title-block-multiple-file",
    visibility: "coming-soon", // "show" "hide"
    name: "Update Title Block Multiple File",
    category: "Batch & Print",
    version: "v1.0",
    command: "GUI Dialog",
    priceUSD: 25,
    priceINR: 999,
    globalCheckoutUrl: "",
    indiaCheckoutUrl: "",
    youtubeUrl: "",
    shortDescription:
      "Batch update title block attributes across an entire folder of DWG files with control over which files and attributes to change.",
    highlights: [
      "Select any title block and add multiple attributes to update",
      "Load all .dwg files from a folder automatically",
      "Remove individual drawings before running batch updates"
    ],
    details:
      "Eliminate tedious drawing-by-drawing edits on project revisions. Pick your title block and target attributes, enter the new values, select the drawing folder, optionally exclude specific files, and update every drawing in one batch run.",
    features: [
      "Choose target title block directly from a dropdown list",
      "Add or remove multiple attributes with custom replacement values",
      "View current Name List and Value List side by side",
      "Automatically discovers all .dwg files in the selected folder",
      "Remove specific drawings from the queue before clicking Update Drawings"
    ],
    compatibility: "AutoCAD (Windows)",
    packageFormat: "Digital Download (.zip)",
    images: [
      {
        src: "assets/images/update-title-block-multiple-file.png",
        alt: "Update Title Block Attribute dialog displaying attribute selection, batch drawing folder picker, DWG list, and remove drawing button",
        caption: "Batch title block attribute updater interface"
      }
    ]
  },
  {
    id: "wall-and-footing",
    visibility: "show", //"coming-soon", // "show" "hide"
    name: "Wall and Footing",
    category: "Structural",
    version: "v1.0",
    command: "GUI Dialog",
    priceUSD: 20,
    priceINR: 1800,
    globalCheckoutUrl: "",
    indiaCheckoutUrl: "",
    youtubeUrl: "",
    shortDescription:
      "Enter custom wall and footing thicknesses to quickly draw clean wall and footing offsets with proper corner junctions.",
    highlights: [
      "Simple input dialog for Wall and Footing thickness",
      "Generates aligned centerline, wall, and footing offsets",
      "Clean T-junctions and corner intersections"
    ],
    details:
      "Speed up foundation and plan layout drafting. Enter your desired Wall Thickness and Footing Thickness, and the tool creates properly centered geometry with crisp corners and T-junctions ready for dimensioning.",
    features: [
      "Minimal, fast dialog for Wall Thickness and Footing Thickness",
      "Accurate symmetrical offsets from the reference centerline",
      "Clean intersection handling at corners and T-junctions",
      "Ready for immediate dimensioning and detailing"
    ],
    compatibility: "AutoCAD (Windows)",
    packageFormat: "Digital Download (.zip)",
    images: [
      {
        src: "assets/images/wall-and-footing.png",
        alt: "Wall and Footing Thickness dialog with dimensioned AutoCAD drawing showing wall thickness and footing thickness offsets at a T-junction",
        caption: "Wall & Footing Thickness dialog and dimensioned junction"
      }
    ]
  }
];
