const styles = [
  { name: "3D Animation", description: "Transform the image into a high-quality 3D Animation style. The subject should be rendered as a polished 3D character with smooth, expressive features and realistic textures for hair, skin, and clothing. Use soft, cinematic lighting to create depth and a sense of high-end production value, similar to a modern animated feature film. The background should be a clean, fully rendered 3D environment that complements the character." },
  { name: "3D cartoon CGI", description: "Convert the image into a playful 3D cartoon CGI style. The character should have a friendly, rounded design with soft, plastic-like textures and bright, cheerful lighting. The overall aesthetic should be clean and stylized, like a children's television show, with simple shapes, vibrant colors, and a slightly exaggerated, charming look." },
  { name: "3d Voxel Art", description: "Recreate the image in a distinct 3d Voxel Art style. The entire scene, including the character, should be constructed from small, colored cubes (voxels), giving it a blocky, pixelated 3D appearance. The lighting should be simple, casting blocky shadows, and the colors should be limited to a retro palette, emphasizing the grid-based structure of the world." },
  { name: "Rubber Hose", description: "Transform the image into a vintage Rubber Hose cartoon from the 1920s or 30s. The character's limbs should be spaghetti-like and bendy, without joints. Use a black and white or sepia color palette with film grain, pie-cut eyes, and white gloves. The animation style should be bouncy and fluid, with a hand-drawn, wobbly feel and a simple, painted background." },
  { name: "Disney", description: "Convert the image into the classic, hand-drawn Disney animated feature film style. The character should have expressive, appealing features with fluid, clean lines. The coloring should be rich and painted, with soft, warm shadows and highlights. The background should be a beautifully painted, watercolor-style landscape or interior, rich in detail and atmosphere." },
  { name: "Dinsey 1990s", description: "Transform the subject into a Dinsey 1990s television cartoon style. The character should be drawn with bold, expressive designs, vibrant, saturated colors, and clean cel-shading. The style should feel energetic, with strong outlines and a slightly textured, hand-painted background typical of the era's high-quality TV animation." },
  { name: "Adventure Time", description: "Convert the image into the whimsical and surreal Adventure Time style. The character should be drawn with thin, noodly limbs, dot eyes, and a simple, expressive face. The colors should be flat and bright, with thin, slightly wobbly outlines. The background should be a fantastical, candy-colored landscape with a hand-drawn, crayon-like texture." },
  { name: "Archer", description: "Transform the image into the sharp, pop-art inspired Archer cartoon style. The character should have thick, bold outlines, heavy, angular shadows, and a limited, flat color palette. The style should be graphic and comic-book like, with a focus on strong poses, dramatic lighting, and a slightly textured, graphic novel feel." },
  { name: "Archie", description: "Convert the image into a classic Archie comic book style. The character should be drawn with a clean, wholesome look, using simple lines, basic shading, and a bright, cheerful color palette. The style should evoke 1950s Americana, with a focus on relatable character designs and a simple, nostalgic background rendered in a traditional comic panel format." },
  { name: "Calvin and Hobbes", description: "Transform the subject into the expressive, hand-drawn style of a Calvin and Hobbes comic strip. The character should have a loose, energetic look with scratchy pen lines and watercolor washes. The style should capture a sense of childhood wonder and mischief, with an emphasis on dynamic poses and a simple, naturalistic background." },
  { name: "Caricature", description: "Convert the image into a stylized Caricature. Exaggerate the subject's most prominent features (e.g., large head, big nose, expressive eyes) for humorous effect, while maintaining likeness. The rendering should be polished and painted, with rich textures and dramatic lighting that highlights the exaggerated forms, set against a simple background." },
  { name: "Cel Shaded", description: "Transform the image into a distinct Cel Shaded cartoon style. The character should be rendered with flat, solid colors and hard-edged, blocky shadows that define their form. The outlines should be bold and consistent, giving the image a clean, comic-book or video game cutscene aesthetic with a focus on sharp contrast." },
  { name: "Chibi", description: "Convert the image into an adorable Chibi style. The character should be super-deformed with an oversized head, large expressive eyes, and a small, chubby body. The style should be cute and charming, with soft, pastel colors, simple shading, and a clean, simple background." },
  { name: "Classic Disney", description: "Transform the image into the timeless Classic Disney animation style from the golden age. The character should be drawn with fluid, graceful lines and expressive features. The coloring should be lush and painterly, with soft, warm light and deep shadows. The background should be a richly detailed, hand-painted watercolor masterpiece." },
  { name: "Claymation", description: "Recreate the image in a Claymation stop-motion style. The character and environment should appear to be made of malleable clay, with visible fingerprints and imperfections. The lighting should be practical, casting real shadows, and the movement should have a slightly jerky, stop-motion feel." },
  { name: "Doraemon", description: "Convert the image into the simple, friendly Doraemon anime style. The character should be drawn with round shapes, large eyes, and a simple, clean design. The colors should be bright and flat, with minimal shading. The background should be a typical Japanese suburban setting, rendered with clean lines and simple details." },
  { name: "Dreamworks", description: "Transform the image into a modern Dreamworks 3D animated style. The character should be rendered with a stylized but appealing design, realistic textures, and expressive facial animation. The lighting should be cinematic and dynamic, creating a rich, immersive world with a high level of detail and visual polish." },
  { name: "Fantasy Cartoon", description: "Convert the image into a vibrant Fantasy Cartoon style. The character should be redesigned with fantastical elements (e.g., pointed ears, magical clothing) in a whimsical, hand-drawn art style. The colors should be rich and magical, with glowing effects and soft, painted backgrounds filled with mythical creatures and enchanted landscapes." },
  { name: "Family Guy", description: "Transform the image into the distinct Family Guy animated style. The character should be drawn with thick, clean outlines, simple shapes, and flat colors. The style is characterized by its stiff character models, limited animation, and a generic, flat background that serves as a stage for the comedy." },
  { name: "Flat", description: "Convert the image into a minimalist Flat design cartoon style. The character and background should be constructed from simple, geometric shapes with no gradients, textures, or shadows. The colors should be bright and solid, creating a clean, modern, and easily readable graphic illustration." },
  { name: "Fortnite", description: "Transform the subject into a Fortnite character. The style should be a stylized 3D render with a slightly cartoonish, action-figure aesthetic. The character should have exaggerated proportions, vibrant colors, and a slightly weathered, textured look. The background should be a dynamic, stylized game environment." },
  { name: "Ghibli Studio", description: "Convert the image into the beautiful, hand-painted Ghibli Studio anime style. The character should be drawn with soft, expressive lines and naturalistic features. The coloring should be watercolor-like, with a soft, warm palette. The background should be a stunningly detailed, pastoral landscape rich with nature and a sense of wonder." },
  { name: "GTA", description: "Transform the image into the gritty GTA loading screen art style. The character should be rendered as a stylized, comic-book-like illustration with heavy black outlines, dramatic shading, and a muted, realistic color palette. The background should be a stylized urban environment with a mature, crime-noir feel." },
  { name: "Impressionist", description: "Convert the image into an Impressionist painting style. The character and background should be rendered with loose, visible brushstrokes and a focus on light and color over detail. The image should have a soft, dreamlike quality, with colors blending together to create a sense of movement and atmosphere." },
  { name: "Lego", description: "Recreate the image in a Lego brick style. The entire scene, including the character, should be constructed from Lego bricks and minifigure parts. The textures should be plastic and glossy, with visible studs and seams. The lighting should be bright and playful, highlighting the toy-like nature of the world." },
  { name: "Ligne Claire", description: "Transform the image into the clean Ligne Claire (clear line) style, made famous by Hergé's Tintin. The character and background should be drawn with strong, consistent black outlines and flat, uniform colors with no shading or hatching. The style is characterized by its clarity, readability, and precise, detailed backgrounds." },
  { name: "Looney Tunes", description: "Convert the image into the classic Looney Tunes cartoon style. The character should be drawn with expressive, exaggerated features and a squash-and-stretch animation feel. The colors should be bright and flat, with simple backgrounds that feature visual gags and a sense of kinetic energy." },
  { name: "Low Poly", description: "Recreate the image in a Low Poly 3D style. The character and environment should be constructed from a small number of geometric facets (polygons), giving it a faceted, angular appearance. The colors should be flat or have simple gradients, and the lighting should be sharp, highlighting the geometric structure." },
  { name: "Marvel", description: "Transform the image into a dynamic Marvel comic book style. The character should be drawn with powerful, heroic proportions, bold outlines, and dramatic shading with heavy shadows. The colors should be vibrant and saturated, with a focus on action and dynamism. The background should be a detailed, action-packed comic panel." },
  { name: "Minecraft", description: "Recreate the image in the iconic Minecraft blocky style. The character and world should be built entirely from large, pixelated blocks with low-resolution textures. The lighting should be simple and blocky, and the colors should be limited to the game's default palette." },
  { name: "Modern Anime", description: "Convert the image into a polished Modern Anime style. The character should be drawn with large, expressive eyes, detailed hair, and stylish clothing. The animation should be fluid, with complex shading, gradients, and visual effects. The background should be a detailed, beautifully rendered anime environment." },
  { name: "Modern Cartoon Network", description: "Transform the image into a Modern Cartoon Network style, characterized by unique, stylized character designs, bold outlines, and flat, vibrant colors. The animation should be energetic and expressive, with a focus on humor and visual gags, set against a stylized, often abstract background." },
  { name: "Muppets", description: "Recreate the image in a Muppets puppet style. The character should appear as a felt and foam puppet with visible seams, textures, and expressive, articulated features. The lighting should be practical, studio lighting, and the background should be a real-world set, giving the image a tangible, handcrafted feel." },
  { name: "Nickelodeon", description: "Convert the image into a classic 90s Nickelodeon cartoon style. The character should be drawn with a slightly gross-out, wobbly aesthetic, bold outlines, and a bright, saturated color palette. The style is characterized by its zany energy, humor, and often textured or patterned backgrounds." },
  { name: "Peanuts", description: "Transform the subject into the simple, charming style of a Peanuts comic strip. The character should be drawn with a large, round head, dot eyes, and a small body using shaky, hand-drawn lines. The colors should be limited and flat, and the background should be minimal, often just a simple horizon line or a few scribbled elements." },
  { name: "Pixar", description: "Convert the image into a high-quality Pixar 3D animated style. The character should be rendered with appealing, expressive features, realistic textures, and complex, emotive lighting. The world should be rich with detail and have a cinematic quality, with a focus on storytelling and emotional resonance." },
  { name: "Playmobil", description: "Recreate the image in a Playmobil toy style. The character should be a stiff, plastic Playmobil figure with simple, painted features and limited articulation. The environment should be constructed from Playmobil sets and accessories, with a clean, toy-like aesthetic and bright, even lighting." },
  { name: "Puppets", description: "Transform the image into a generic Puppets style. The character should be rendered as a hand puppet or marionette, made from various materials like cloth, wood, or plastic. The style should highlight the handcrafted nature of the puppet, with visible strings, seams, or textures, set against a simple stage background." },
  { name: "Snoopy", description: "Convert the image into the specific style of Snoopy from the Peanuts comics. The character should be drawn as a simple, white beagle with floppy black ears and a round nose, using shaky, hand-drawn lines. The style is minimalist and charming, often featuring Snoopy in imaginative poses on his doghouse." },
  { name: "Soft Plush Toy", description: "Recreate the image as a Soft Plush Toy. The character should appear to be made of soft, fuzzy fabric with visible stitching, button eyes, and stuffed proportions. The lighting should be soft and warm, highlighting the cuddly texture of the toy, set against a cozy background." },
  { name: "Realistic", description: "Transform the cartoon image into a Realistic style. The character should be rendered with photorealistic detail, including lifelike skin texture, hair, and clothing. The lighting should be natural and complex, creating deep shadows and highlights. The background should be a detailed, real-world environment." },
  { name: "Ren and Stimpy", description: "Convert the image into the grotesque and hyper-expressive Ren and Stimpy cartoon style. The character should be drawn with bulging eyes, veins, and exaggerated, often gross, features. The animation style is fluid and manic, with painted backgrounds that are often surreal and detailed." },
  { name: "Rick and Morty", description: "Transform the image into the distinct Rick and Morty adult animation style. The character should be drawn with shaky outlines, simple shapes, and flat, slightly muted colors. The pupils should be scribbled dots. The background should be a bizarre, sci-fi environment rendered in the same loose, hand-drawn style." },
  { name: "Roblox", description: "Recreate the image in the blocky Roblox game style. The character should be a customizable Roblox avatar composed of simple, blocky parts with user-created textures and accessories. The world should be made of similar blocks, with simple lighting and a low-fidelity, user-generated content aesthetic." },
  { name: "Rugrats", description: "Convert the image into the wobbly, hand-drawn Rugrats cartoon style. The character should be drawn with thick, shaky outlines and a slightly grotesque, baby-like design. The colors should be bright and slightly mismatched, and the background should be drawn from a low, toddler's-eye perspective with a crayon-like texture." },
  { name: "Scooby Doo", description: "Transform the image into the classic Scooby Doo Saturday morning cartoon style. The character should be drawn with clean lines, simple shading, and a slightly stiff animation feel. The colors should be muted and earthy, and the background should be a spooky, painted environment like a haunted house or foggy moor." },
  { name: "Simpson", description: "Convert the image into the iconic Simpson cartoon style. The character should be drawn with yellow skin, an overbite, and large, circular eyes. The outlines should be clean and bold, and the colors should be flat and bright. The background should be a typical Springfield location, rendered in the same simple style." },
  { name: "South Park", description: "Recreate the image in the crude South Park cut-out animation style. The character should be made of simple, geometric construction paper shapes with crude textures and limited animation. The movement should be jerky and stiff, and the background should be a simple, flat landscape." },
  { name: "Spongbob", description: "Transform the image into the zany SpongeBob SquarePants cartoon style. The character should be drawn with thick, variable-width outlines and a highly expressive, often wobbly design. The colors should be bright and aquatic, and the background should be a detailed, painted underwater environment with flower clouds." },
  { name: "Steampunk", description: "Convert the image into a detailed Steampunk illustration style. The character should be redesigned with Victorian-era clothing, brass goggles, gears, and clockwork accessories. The style should be rendered with a warm, sepia-toned palette, detailed line work, and textures of metal, leather, and steam." },
  { name: "Steven Universe", description: "Transform the image into the soft, pastel Steven Universe cartoon style. The character should be drawn with a diverse, expressive design and a warm, gentle color palette. The backgrounds should be beautifully painted with soft, glowing watercolors and a focus on magical, crystalline landscapes." },
  { name: "Stop Motion", description: "Recreate the image in a general Stop Motion animation style. The character and objects should appear to be made of physical materials like clay, wood, or fabric, with visible textures and imperfections. The movement should have a slight jitter, and the lighting should be practical and atmospheric." },
  { name: "Stylized", description: "Convert the image into a unique Stylized cartoon look. The character should be rendered with a distinct artistic vision, using non-photorealistic rendering techniques. This could involve exaggerated proportions, unique texture application, experimental color palettes, or a specific cultural art influence, creating a fresh and original visual identity." },
  { name: "Superhero", description: "Transform the image into a classic Superhero comic book style. The character should be drawn with an idealized, muscular physique, a dynamic pose, and a form-fitting costume. The style should feature bold outlines, dramatic shading, and powerful action lines, set against a dynamic cityscape or cosmic background." },
  { name: "Teen Titans", description: "Convert the image into the energetic Teen Titans (original series) animation style. The character should be drawn with a blend of American cartoon and Japanese anime influences, featuring expressive designs, bold colors, and dynamic action lines. The background should be a stylized, modern city with a high-tech feel." },
  { name: "UPA", description: "Transform the image into the mid-century modern UPA (United Productions of America) animation style. The character should be a highly stylized, abstract design using simple geometric shapes, bold lines, and flat, limited colors. The background should be minimalist and modern, resembling a piece of abstract art." },
  { name: "Vector Art", description: "Convert the image into a clean Vector Art style. The character and background should be constructed from precise, scalable mathematical paths, resulting in smooth, clean lines and shapes with no pixelation. The colors should be solid or have smooth gradients, creating a sharp, modern graphic illustration." },
  { name: "Western Comic", description: "Transform the image into a traditional Western Comic book style. The character should be drawn with realistic proportions, detailed cross-hatching and dot-screen shading for tone, and a gritty, action-oriented feel. The colors should be slightly muted, and the background should be a detailed, hand-drawn scene with a sense of place and atmosphere." },
  { name: "Sports Caricature", description: "Transform the image into a highly exaggerated Sports Caricature style. The subject should be reimagined as a basketball player in dynamic motion, featuring humorously distorted proportions: a large, expressive head, a small torso, and extremely long, elastic limbs with oversized hands and feet. Use ultra-smooth digital brushwork and hyper-polished rendering to emphasize sweaty skin textures, glossy highlights, and sculpted muscle definition. The background should remain clean and white to focus entirely on the kinetic energy and personality of the athlete." }
];

const fileInput = document.getElementById("fileInput");
const dropZone = document.getElementById("dropZone");
const styleSelect = document.getElementById("styleSelect");
const convertBtn = document.getElementById("convertBtn");
const downloadBtn = document.getElementById("downloadBtn");
const originalPreview = document.getElementById("originalPreview");
const canvas = document.getElementById("styledCanvas");
const styleNote = document.getElementById("styleNote");
const styleList = document.getElementById("styleList");
const ctx = canvas.getContext("2d");

let currentImageSrc = "";

function populateStyles() {
  styles.forEach((style) => {
    const option = document.createElement("option");
    option.value = style.name;
    option.textContent = style.name;
    styleSelect.appendChild(option);

    const li = document.createElement("li");
    li.innerHTML = `<strong>${style.name}</strong><span>${style.description}</span>`;
    styleList.appendChild(li);
  });
  updateStyleNote(styleSelect.value);
}

function updateStyleNote(styleName) {
  const style = styles.find((item) => item.name === styleName);
  styleNote.textContent = style ? style.description : "";
}

function handleFiles(files) {
  const [file] = files;
  if (!file || !file.type.startsWith("image")) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    currentImageSrc = event.target.result;
    originalPreview.src = currentImageSrc;
    drawStyled();
  };
  reader.readAsDataURL(file);
}

function drawStyled() {
  if (!currentImageSrc) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  const img = new Image();
  img.onload = () => {
    const maxSize = 1000;
    const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
    const width = img.width * scale;
    const height = img.height * scale;

    canvas.width = width;
    canvas.height = height;

    ctx.save();
    ctx.filter = "grayscale(1) contrast(1.2) brightness(1.05)";
    ctx.drawImage(img, 0, 0, width, height);
    ctx.restore();

    const gradientHeight = Math.min(120, height * 0.2);
    const gradient = ctx.createLinearGradient(0, height - gradientHeight, 0, height);
    gradient.addColorStop(0, "rgba(0,0,0,0.65)");
    gradient.addColorStop(1, "rgba(0,0,0,0.4)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, height - gradientHeight, width, gradientHeight);

    ctx.fillStyle = "white";
    ctx.font = `900 ${Math.max(16, width * 0.025)}px Inter, Arial, sans-serif`;
    ctx.textBaseline = "bottom";
    const styleName = styleSelect.value || "Styled";
    ctx.fillText(styleName.toUpperCase(), 18, height - 18);
  };
  img.src = currentImageSrc;
}

function downloadStyled() {
  if (!canvas.width || !canvas.height) return;
  const link = document.createElement("a");
  link.download = `${styleSelect.value || "styled"}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

fileInput.addEventListener("change", (e) => handleFiles(e.target.files));

convertBtn.addEventListener("click", drawStyled);

downloadBtn.addEventListener("click", downloadStyled);

styleSelect.addEventListener("change", (e) => {
  updateStyleNote(e.target.value);
  if (currentImageSrc) drawStyled();
});

["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (e) => {
    e.preventDefault();
    dropZone.classList.add("dragging");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragging");
  });
});

dropZone.addEventListener("drop", (e) => {
  handleFiles(e.dataTransfer.files);
});

populateStyles();
