import { BlogPost, calculateReadingTime, generateSlug } from './blogTypes';

// In a production app, this would be fetched from a CMS or database
// For this demo, we'll use local storage to persist blog posts
const STORAGE_KEY = 'coffee-pourover-blog-posts';

// Sample blog posts for initial data
const sampleBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Perfect Hario V60 Pour-Over Technique',
    slug: 'perfect-hario-v60-pourover-technique',
    author: 'Coffee Expert',
    date: '2023-08-15T08:00:00Z',
    content: `
# The Perfect Hario V60 Pour-Over Technique

Pour-over coffee is an art form that allows you to extract the delicate flavors of specialty coffee beans. The Hario V60 is one of the most popular brewing methods for this purpose, known for its conical design and spiral ridges.

## What You'll Need

* Hario V60 dripper
* Hario V60 paper filter
* Fresh coffee beans (medium-fine grind)
* Gooseneck kettle
* Digital scale
* Timer
* Mug or server

## The Brewing Process

### Step 1: Preparation

Start by boiling filtered water to 200°F (93°C). While the water is heating, grind 15g of coffee beans to a medium-fine consistency, similar to table salt.

Place the paper filter in the V60 and rinse it thoroughly with hot water. This removes any paper taste and preheats your dripper and vessel.

### Step 2: The Bloom

Place your V60 on a scale with your mug or server beneath it. Add the ground coffee and make a small well in the center. Start your timer and pour 30g of water (twice the weight of the coffee) in a circular motion, making sure all grounds are saturated.

Let it bloom for 30-45 seconds. During this time, CO2 is released from the coffee, which can disrupt extraction if not allowed to escape first.

### Step 3: The Pour

After the bloom, slowly pour water in a gentle, circular motion, starting from the center and moving outward, then back to the center. Avoid pouring directly onto the filter. Pour until you reach 250g of water total (a 1:16.7 coffee-to-water ratio).

The entire brew should take between 2:30 and 3:00 minutes. If it's faster, your grind is too coarse; if it's slower, your grind is too fine.

## Variables to Experiment With

* Coffee-to-water ratio (try 1:15 to 1:17)
* Water temperature (91-94°C)
* Grind size (slightly finer or coarser)
* Pour rate (faster or slower)
* Number of pours (continuous vs. pulse brewing)

By mastering the V60 technique and experimenting with these variables, you'll be able to brew a clean, flavorful cup that showcases the unique characteristics of your favorite coffee beans.

Happy brewing!
    `,
    excerpt: 'Learn the step-by-step process to brew the perfect cup of coffee using the Hario V60 pour-over method, from preparation to pouring techniques.',
    coverImage: '/images/blog/hario-v60.png',
    tags: ['brewing techniques', 'Hario V60', 'pour-over', 'coffee guide'],
    readingTime: 4,
    relatedPosts: ['2', '3', '4']
  },
  {
    id: '2',
    title: 'Understanding Coffee-to-Water Ratios',
    slug: 'understanding-coffee-to-water-ratios',
    author: 'Brew Master',
    date: '2023-07-28T10:30:00Z',
    content: `
# Understanding Coffee-to-Water Ratios

The coffee-to-water ratio is one of the most critical factors in brewing delicious coffee. It's the foundation upon which extraction is built, and getting it right can make the difference between a balanced, flavorful cup and one that's either weak and underwhelming or bitter and overwhelming.

## The Golden Ratio

The Specialty Coffee Association (SCA) recommends a "golden ratio" of 1:18 (1g of coffee for every 18g of water). However, this is just a starting point. Many coffee enthusiasts prefer a slightly stronger ratio between 1:15 and 1:17.

## How Ratios Affect Your Brew

* **Stronger Ratio (e.g., 1:14)**: More coffee relative to water creates a more concentrated, fuller-bodied cup. This might bring out more sweetness and body, but could mask delicate flavors.

* **Weaker Ratio (e.g., 1:18)**: Less coffee relative to water produces a lighter, sometimes clearer cup that can highlight acidity and subtle flavor notes, but might lack body.

## Finding Your Perfect Ratio

The best ratio depends on:

1. **Coffee Origin and Roast**: Lighter roasts often benefit from a stronger ratio to extract their harder, denser beans. Darker roasts may need a weaker ratio to avoid over-extraction and bitterness.

2. **Brewing Method**: Different methods extract coffee differently:
   - Pour-over: 1:16 to 1:17
   - French Press: 1:14 to 1:16
   - Aeropress: 1:15 to 1:18
   - Espresso: 1:2 to 1:2.5

3. **Personal Preference**: Ultimately, the perfect ratio is the one that tastes best to you!

## Measuring Accurately

For consistency, always measure by weight (grams) rather than volume. Coffee density varies greatly depending on origin, roast level, and grind size, making volumetric measurements unreliable.

A digital scale is an essential tool for any serious coffee brewer. It allows you to replicate your perfect cup time after time.

## Experimenting with Ratios

To find your ideal ratio:

1. Start with the standard 1:16 ratio
2. Change only one variable at a time
3. Keep notes on what you liked or didn't like
4. Adjust in small increments (try 1:15 or 1:17 next)
5. Once you find the sweet spot, you can fine-tune even further

Remember, coffee brewing is both a science and an art. The ratio is your foundation, but the journey of experimentation is what makes coffee brewing so rewarding!
    `,
    excerpt: 'Discover how coffee-to-water ratios affect your brew and learn how to find the perfect balance for your preferred brewing method and taste preferences.',
    coverImage: '/images/blog/coffee-to-water.png',
    tags: ['coffee ratio', 'brewing basics', 'coffee tips'],
    readingTime: 3,
    relatedPosts: ['1', '3']
  },
  {
    id: '3',
    title: 'The Impact of Water Quality on Your Coffee',
    slug: 'impact-of-water-quality-on-coffee',
    author: 'Water Specialist',
    date: '2023-09-05T09:15:00Z',
    content: `
# The Impact of Water Quality on Your Coffee

Water makes up more than 98% of your brewed coffee, yet it's often the most overlooked ingredient. The mineral content, pH level, and overall quality of your water dramatically influence the extraction process and final taste of your coffee.

## The Ideal Water Composition

The Specialty Coffee Association (SCA) has established standards for water used in coffee brewing:

- **Total Dissolved Solids (TDS)**: 150 ppm (acceptable range: 75-250 ppm)
- **Calcium Hardness**: 4 grains or 68 ppm (acceptable range: 1-5 grains)
- **Total Alkalinity**: 40 ppm (acceptable range: 40-70 ppm)
- **pH**: 7.0 (acceptable range: 6.5-7.5)
- **Sodium**: 10 ppm (acceptable range: 5-30 ppm)
- **Odor**: Clean, fresh, odor-free
- **Chlorine**: 0 ppm

## How Water Affects Extraction

### Mineral Content

- **Calcium and Magnesium**: These minerals are excellent at binding with coffee compounds and extracting flavor. Too little, and your coffee will be under-extracted and sour; too much, and it can over-extract and taste bitter.
  
- **Bicarbonate (Alkalinity)**: Acts as a buffer and neutralizes acids in coffee. High alkalinity water results in flat, dull coffee because it neutralizes the bright, fruity acids that give specialty coffee its character.

### pH Level

While neutral water (pH 7) is ideal, slightly alkaline water tends to make coffee taste flat, while slightly acidic water can enhance brightness but might mask other flavors.

## Common Water Problems

### Hard Water

Water with high mineral content, especially calcium and magnesium, can:
- Create scale buildup in your equipment
- Lead to over-extraction and bitterness
- Enhance body but potentially mask subtle flavors

### Soft Water

Water with low mineral content can:
- Result in under-extraction and sourness
- Produce weak, thin-bodied coffee
- Fail to bring out the full flavor potential

### Chlorinated Water

Chlorine can:
- Impart off-flavors and odors
- React with organic compounds in coffee
- Easily be removed by filtering or boiling

## Solutions for Better Water

1. **Filtered Tap Water**: A simple carbon filter (like Brita) can remove chlorine and some impurities, but doesn't address mineral content.

2. **Bottled Water**: Not all bottled waters are created equal. Look for brands with TDS between 150-200 ppm.

3. **Third Wave Water**: These mineral packets can be added to distilled water to create the ideal brewing water.

4. **Home Water Treatment**: Systems like reverse osmosis with remineralization provide complete control over your water composition.

## Testing Your Water

Before investing in expensive treatment options, consider testing your tap water to understand its current composition. Water test kits are affordable and provide valuable information about what you might need to adjust.

Remember, the perfect water for coffee brewing is not necessarily the purest water—it's water with the right balance of minerals to extract the best flavors from your beans. By paying attention to this crucial ingredient, you can dramatically improve your home brewing results.
    `,
    excerpt: 'Learn how the mineral content and quality of your water affects coffee extraction and flavor, plus practical solutions for achieving the ideal brewing water.',
    coverImage: '/images/blog/water-quality.png',
    tags: ['water quality', 'coffee science', 'brewing tips'],
    readingTime: 5,
    relatedPosts: ['1', '2']
  },
  {
    id: '4',
    title: '手沖咖啡 4:6 法 - 酸甜濃度自由調整',
    slug: '46-method-sweetness-concentration',
    author: 'Coffee Expert',
    date: '2024-01-10T08:00:00Z',
    content: `
# 手沖咖啡 4:6 法 - 酸甜濃度自由調整

The 4:6 method was invented by **Tetsu Kasuya**, the 2016 World Brewers Cup Champion. This revolutionary technique gives you complete control over your coffee's sweetness, acidity, and concentration through simple adjustments to your pour ratios.

## 4:6 的原理 (The 4:6 Principle)

The method divides your total water into two parts:

- **前 40%** (First 40%) → Controls **酸甜比例** (Sweetness vs Sourness)
- **後 60%** (Last 60%) → Controls **濃度** (Concentration/Strength)

### Basic Recipe

- **Coffee**: 20g (medium-coarse grind)
- **Water**: 300g at 92°C
- **Ratio**: 1:15

---

## Part 1: 調整酸甜 (Adjusting Sweetness vs Sourness)

The first 40% of water (120g) is split into **two pours**. The ratio between these pours determines the flavor balance:

### 🍯 想要更甜 (More Sweetness)

**Pour 1:** 40g → **Pour 2:** 80g → **Total:** 120g

A smaller first pour extracts less acidity initially, then the larger second pour emphasizes sweetness.

### ⚖️ 平衡風味 (Balanced - Standard)

**Pour 1:** 50g → **Pour 2:** 70g → **Total:** 120g

The classic ratio for a well-balanced cup with both acidity and sweetness.

### 🍋 想要更酸 (More Sourness/Acidity)

**Pour 1:** 70g → **Pour 2:** 50g → **Total:** 120g

Or even more acidic:

**Pour 1:** 80g → **Pour 2:** 40g → **Total:** 120g

A larger first pour extracts more bright, fruity acids upfront, creating a more vibrant cup.

---

## Part 2: 調整濃度 (Adjusting Concentration)

The remaining 60% of water (180g) controls the **body and strength**. You can divide this into different numbers of pours:

### ☕ 標準濃度 (Standard Concentration) - 3 Pours

**60g → 60g → 60g** = 180g total

Three equal pours create a balanced, medium-bodied cup. This is the standard approach.

### 🌊 較淡口感 (Lighter Body) - 4 Pours

**45g → 45g → 45g → 45g** = 180g total

More frequent, smaller pours create a cleaner, lighter cup with more clarity.

### 💪 較濃口感 (Stronger/Bolder) - 2 Pours

**90g → 90g** = 180g total

Fewer, larger pours create a fuller-bodied, more concentrated cup.

---

## 完整沖煮步驟 (Complete Brewing Steps)

1. **準備** - Rinse filter, add 20g coffee (medium-coarse), create a small well
2. **第一注** - Pour your first amount (40-80g based on desired acidity)
3. **等待** - Wait for complete drawdown (~45 seconds)
4. **第二注** - Pour remaining first-half water
5. **等待** - Wait for complete drawdown
6. **後段注水** - Continue with your chosen concentration pours (2-4 pours)
7. **完成** - Total brew time should be around 3:30

---

## 風味調整表 (Flavor Adjustment Chart)

**甜+淡 (Sweet & Light):** 40, 80 + 45, 45, 45, 45

**甜+標準 (Sweet & Medium):** 40, 80 + 60, 60, 60

**甜+濃 (Sweet & Strong):** 40, 80 + 90, 90

**平衡+淡 (Balanced & Light):** 50, 70 + 45, 45, 45, 45

**平衡+標準 (Balanced & Medium):** 50, 70 + 60, 60, 60

**平衡+濃 (Balanced & Strong):** 50, 70 + 90, 90

**酸+淡 (Bright & Light):** 70, 50 + 45, 45, 45, 45

**酸+標準 (Bright & Medium):** 70, 50 + 60, 60, 60

**酸+濃 (Bright & Strong):** 70, 50 + 90, 90

---

## Pro Tips

- **Gently shake** the dripper after each pour to even out extraction
- Use a **medium-coarse grind** - coarser than typical V60
- **Wait for complete drawdown** between each pour
- Water temperature: **92°C** works well for most beans
- Experiment with different combinations to find your perfect cup!

The beauty of the 4:6 method is its flexibility. Once you understand the principles, you can dial in any coffee to match your taste preferences. Happy brewing! ☕
    `,
    excerpt: '世界冠軍 4:6 手沖法完整教學 - 學會如何透過調整注水比例來控制咖啡的酸甜度和濃度。Learn the World Champion 4:6 pour-over method and how to adjust sweetness, acidity, and concentration.',
    coverImage: '/images/blog/46-method.png',
    tags: ['4:6 method', 'Tetsu Kasuya', 'pour-over', 'brewing techniques', 'V60', '手沖咖啡'],
    readingTime: 6,
    relatedPosts: ['1', '2']
  },
  {
    id: '5',
    title: 'El Paraíso Coffee: Diego Bermúdez, Thermal Shock Processing and How to Brew It',
    slug: 'el-paraiso-coffee-thermal-shock-brew-guide',
    author: 'Coffee Expert',
    date: '2026-12-10T08:00:00Z',
    lang: 'en',
    translations: { 'zh-Hant': 'el-paraiso-coffee-thermal-shock-brew-guide-zh-hant' },
    metaTitle: 'El Paraíso Coffee: Thermal Shock Process & Pour-Over Guide',
    metaDescription: 'Finca El Paraíso in Cauca, Colombia: how Diego Bermúdez\'s double anaerobic thermal shock process works, what Lychee lots taste like, and a V60 recipe.',
    keywords: ['El Paraíso coffee', 'Finca El Paraíso', 'Diego Bermúdez', 'thermal shock coffee', 'double anaerobic coffee', 'El Paraíso Lychee', 'Cauca Colombia coffee', 'pour-over recipe'],
    content: `
If you have seen a bag of Colombian coffee that promises lychee, peach or rose on the label, there is a good chance it came from **Finca El Paraíso**. Few farms have shaped the conversation around experimental processing as much as this one. This guide covers where El Paraíso coffee comes from, how its **thermal shock** process works, what the cups taste like, and how to brew it well as a pour-over.

## Where Is Finca El Paraíso?

Finca El Paraíso sits in the mountains of **Cauca, in southwest Colombia**, at roughly **1,900 metres above sea level**. The climate is cool and humid with little change between seasons, and winds from the Pacific keep temperatures low. Slow cherry ripening at this altitude builds sugar and acidity, which gives the processing team plenty of material to work with.

The farm is run by **Diego Samuel Bermúdez** and his family. Diego studied agribusiness, and he and his family later founded **Indestec**, a company built around applying technology to coffee farming and processing. Lots from the family's farms have placed in the **Cup of Excellence** competition several times.

Most of El Paraíso's famous lots are **Castillo**, a disease-resistant variety that is common across Colombia and is not usually associated with exotic flavours. That is part of what makes the farm interesting: much of the character in the cup comes from how the coffee is processed, not only from the variety. The farm also produces lots of Geisha and Pink Bourbon.

## What Is Thermal Shock Processing?

"Thermal shock" is the name most roasters use for El Paraíso's signature method. It is a **double anaerobic fermentation** followed by a quick hot and cold wash. Details vary from lot to lot, but roasters describe the main steps like this:

1. **Selective picking.** Only ripe cherries are harvested, then cleaned (often with ozonated water) to reduce unwanted microbes.
2. **First anaerobic fermentation.** Whole cherries ferment in sealed stainless steel tanks with no oxygen, at a controlled cool temperature, for roughly two days.
3. **Second fermentation.** The cherries are pulped, and the beans ferment again in their mucilage, often with selected yeast and bacteria cultures that the team has isolated and grown.
4. **Thermal shock.** The beans are washed in hot water at about **40°C**, then immediately in cold water at about **12°C**. The hot wash is said to help the seed take up aromatics from the fermentation. The cold wash stops fermentation at the right moment.
5. **Controlled drying.** Instead of drying on patios, the beans dry slowly in mechanical dryers or dehumidifiers at low temperature, which keeps the result consistent.

Every stage is measured: pH, temperature, sugar levels and time. That control is why El Paraíso lots taste so consistent from one harvest to the next.

### A Note on Transparency

Thermal shock coffees are part of a wider debate in specialty coffee about co-fermentation and "infused" coffees. El Paraíso has said its cultures come from the coffee cherry itself, while some roasters describe the cultures as derived from fruit microorganisms. If you care about exactly how a coffee was made, ask your roaster. A good one will tell you what they know about the lot.

## What Does El Paraíso Coffee Taste Like?

Expect a cup that is **very aromatic, sweet and fruit-forward**, with a syrupy body and a long finish. Some well-known lots and the notes roasters list for them:

* **Lychee:** lychee, peach, white grape, green apple and honey. The most famous El Paraíso coffee.
* **Red Plum:** dark plum, red wine and cacao.
* **Rose / floral lots:** rose, hibiscus and tea-like sweetness.
* **Geisha lots:** jasmine, bergamot and stone fruit, with the clarity Geisha is known for.

Because the fermentation is so controlled, these coffees rarely taste "boozy" or funky the way some wild-fermented naturals can. They are clean, but loud.

## How to Brew El Paraíso Coffee (V60 Recipe)

Heavily processed coffees tend to be **very soluble**. They extract quickly, so the usual light-roast advice of very hot water and a fine grind can push them into bitterness. Start a little gentler:

* **Coffee:** 15g
* **Water:** 240g (ratio **1:16**)
* **Water temperature:** 88-90°C
* **Grind:** medium, slightly coarser than your usual V60 grind
* **Target brew time:** 2:30-2:50

### Steps

1. **0:00 - Bloom** with 45g of water. Swirl gently so every ground is wet.
2. **0:40 - First pour** up to 120g, in slow circles.
3. **1:10 - Second pour** up to 180g.
4. **1:40 - Final pour** up to 240g, then give the dripper one gentle swirl.
5. Let it drain fully. Taste once it has cooled a little, because the fruit and florals open up as the temperature drops.

You can follow this recipe step by step with the [brewing timer](/brewing), and change the ratio there if you want a stronger or lighter cup. For more control over sweetness and body, the [4:6 method](/blog/46-method-sweetness-concentration) also works very well with these coffees.

### Dialling In

* **Too sharp or thin?** Grind a touch finer, or raise the temperature to 91°C.
* **Bitter, drying or heavy?** Grind coarser, drop to 87°C, or try a weaker ratio such as 1:17.
* **Aromas muted?** Rest the beans longer. Many thermal shock lots taste best 2-4 weeks after roasting.

Water also matters. Soft, low-alkalinity water lets the fruit acidity come through. See our guide on [water quality](/blog/impact-of-water-quality-on-coffee) for more.

## Is El Paraíso Coffee Worth It?

El Paraíso lots usually cost more than a typical Colombian coffee, and the flavours are bold enough that they divide opinion. If you enjoy fruit-forward, aromatic coffee, or you are curious about what processing can do to a cup, a bag of El Paraíso Lychee is one of the best introductions to modern experimental coffee. If you prefer chocolate and nut notes, a classic washed Colombian may suit you better.

Either way, brew it with care, take notes, and let the coffee show you what it can do. Happy brewing!
    `,
    excerpt: 'Finca El Paraíso in Cauca, Colombia is famous for thermal shock coffees like its Lychee lot. Learn how Diego Bermúdez\'s process works, what it tastes like, and how to brew it.',
    coverImage: '/images/blog/el-paraiso.png',
    coverImageAlt: 'El Paraíso coffee from Cauca, Colombia: thermal shock processing and pour-over guide',
    tags: ['El Paraíso', 'Colombian coffee', 'coffee processing', 'pour-over', 'coffee origins'],
    readingTime: 6,
    relatedPosts: ['6', '4', '3']
  },
  {
    id: '6',
    title: 'El Paraíso 咖啡完整指南：Diego Bermúdez 熱衝擊處理法與手沖配方',
    slug: 'el-paraiso-coffee-thermal-shock-brew-guide-zh-hant',
    author: 'Coffee Expert',
    date: '2026-12-10T08:00:00Z',
    lang: 'zh-Hant',
    translations: { en: 'el-paraiso-coffee-thermal-shock-brew-guide' },
    metaTitle: 'El Paraíso 咖啡指南：熱衝擊處理法、荔枝風味與手沖配方',
    metaDescription: '哥倫比亞考卡 El Paraíso 天堂莊園介紹：Diego Bermúdez 的雙重厭氧熱衝擊處理法如何運作、荔枝批次的風味特色，以及適合 V60 的手沖配方與調整技巧。',
    keywords: ['El Paraíso 咖啡', '天堂莊園', 'Diego Bermúdez', '熱衝擊處理法', '雙重厭氧', '荔枝咖啡', '哥倫比亞考卡', '手沖咖啡配方', '處理法'],
    content: `
如果你曾經看過一包標示著「荔枝」、「水蜜桃」或「玫瑰」風味的哥倫比亞咖啡，它很可能來自 **El Paraíso 天堂莊園（Finca El Paraíso）**。在實驗性處理法的發展上，很少莊園的影響力能與它相比。這篇文章會介紹 El Paraíso 咖啡的產地、**熱衝擊（Thermal Shock）處理法**的原理、杯中風味，以及如何用手沖把它沖得好喝。

## El Paraíso 莊園在哪裡？

El Paraíso 位於 **哥倫比亞西南部的考卡省（Cauca）** 山區，海拔約 **1,900 公尺**。當地氣候涼爽潮濕、四季變化不大，來自太平洋的風讓氣溫維持偏低。高海拔讓咖啡果實熟成得較慢，累積更多糖分與酸質，為後段處理提供了很好的基礎。

莊園由 **Diego Samuel Bermúdez** 與家人經營。Diego 主修農業企業管理，之後與家人創立了 **Indestec** 公司，致力於把科技應用在咖啡種植和處理上。家族莊園的批次曾多次在 **卓越杯（Cup of Excellence）** 比賽中獲得名次。

El Paraíso 最有名的批次大多是 **卡斯提優（Castillo）** 品種。這是一個在哥倫比亞非常普遍、抗病力強的品種，一般不會讓人聯想到奇異的風味。這正是它有趣的地方：杯中的特色很大程度來自處理法，而不只是品種。莊園也有生產藝伎（Geisha）和粉紅波旁（Pink Bourbon）批次。

## 什麼是熱衝擊處理法？

「熱衝擊」是大多數烘豆商對 El Paraíso 招牌處理法的稱呼。它是一種 **雙重厭氧發酵（Double Anaerobic）**，最後再用一熱一冷的水快速清洗。每個批次的細節不同，但烘豆商普遍這樣描述主要步驟：

1. **精選採收**：只採收成熟的果實，並用臭氧水等方式清洗，減少不需要的微生物。
2. **第一次厭氧發酵**：整顆果實放進密封的不鏽鋼槽，在無氧、低溫可控的環境下發酵大約兩天。
3. **第二次發酵**：果實去皮後，咖啡豆帶著果膠再次發酵，通常會加入團隊自行分離培養的酵母和菌種。
4. **熱衝擊**：先用約 **40°C** 的熱水清洗咖啡豆，再立即用約 **12°C** 的冷水清洗。一般認為熱水有助種子吸收發酵產生的香氣，冷水則在適當的時間點停止發酵。
5. **控制乾燥**：不在曬場日曬，而是在低溫的機械乾燥機或除濕設備中慢慢乾燥，讓品質更穩定。

每一個階段都有數據監控，包括酸鹼值、溫度、糖度和時間。這種精準控制，正是 El Paraíso 每一年的批次風味都很穩定的原因。

### 關於透明度

熱衝擊咖啡也是精品咖啡界關於「共同發酵」與「風味添加（infused）」爭議的一部分。El Paraíso 表示使用的菌種來自咖啡果實本身，但也有烘豆商形容這些菌種源自水果微生物。如果你很在意一支咖啡的製作方式，可以直接詢問你的烘豆商，好的烘豆商會告訴你他們對這個批次的了解。

## El Paraíso 咖啡是什麼味道？

你可以期待一杯 **香氣奔放、甜感明顯、果香強烈** 的咖啡，口感如糖漿般滑順，尾韻悠長。幾個知名批次與烘豆商常見的風味描述：

* **荔枝（Lychee）**：荔枝、水蜜桃、白葡萄、青蘋果、蜂蜜。這是 El Paraíso 最具代表性的咖啡。
* **紅李（Red Plum）**：深色李子、紅酒、可可。
* **玫瑰／花香系列**：玫瑰、洛神花、茶感甜味。
* **藝伎批次**：茉莉、佛手柑、核果，以及藝伎特有的乾淨度。

因為發酵過程控制得很精準，這些咖啡很少出現一些野生發酵日曬豆常見的酒味或雜味。它們乾淨，但風味非常鮮明。

## 如何沖煮 El Paraíso 咖啡（V60 配方）

經過大量處理的咖啡通常 **可溶性很高**，萃取速度快。如果照一般淺焙豆的建議，用很燙的水和很細的研磨，很容易萃取過度而變苦。建議先用溫和一點的參數：

* **咖啡粉**：15g
* **水量**：240g（粉水比 **1:16**）
* **水溫**：88-90°C
* **研磨度**：中等，比平常沖 V60 略粗
* **目標時間**：2:30-2:50

### 沖煮步驟

1. **0:00 悶蒸**：注入 45g 水，輕輕搖晃濾杯，讓所有咖啡粉都均勻濕潤。
2. **0:40 第一段注水**：以慢速畫圈注水至 120g。
3. **1:10 第二段注水**：注水至 180g。
4. **1:40 第三段注水**：注水至 240g，然後輕輕搖晃一次濾杯。
5. 等待完全滴落。稍微放涼後再品嚐，溫度下降時果香和花香會更明顯。

你可以用我們的 [沖煮計時器](/brewing) 一步一步跟著這個配方沖煮，也可以在那裡調整粉水比，讓咖啡更濃或更淡。如果想更細緻地控制甜感和濃度，[4:6 沖煮法](/blog/46-method-sweetness-concentration) 也非常適合這類咖啡。

### 風味調整

* **太尖酸或太稀薄？** 研磨調細一點，或把水溫提高到 91°C。
* **苦、澀或太厚重？** 研磨調粗、水溫降到 87°C，或改用較淡的 1:17 粉水比。
* **香氣不明顯？** 讓咖啡豆多養一段時間。很多熱衝擊批次在烘焙後 2 至 4 星期最好喝。

水質也很重要。軟水、低鹼度的水能讓果酸表現得更好，詳情可參考我們的 [水質指南](/blog/impact-of-water-quality-on-coffee)（英文）。

## El Paraíso 咖啡值得買嗎？

El Paraíso 的批次通常比一般哥倫比亞咖啡貴，而且風味鮮明，喜好兩極。如果你喜歡果香和香氣濃郁的咖啡，或者想知道處理法能為一杯咖啡帶來多大的改變，一包 El Paraíso 荔枝是認識現代實驗性處理法最好的入門之一。如果你偏好巧克力和堅果調性，經典的哥倫比亞水洗豆可能更適合你。

無論如何，用心沖煮、記錄每一杯的感受，讓咖啡告訴你它的可能性。祝你沖煮愉快！
    `,
    excerpt: '哥倫比亞考卡 El Paraíso 天堂莊園以荔枝等熱衝擊處理咖啡聞名。了解 Diego Bermúdez 的處理法如何運作、風味特色，以及最適合的手沖配方。',
    coverImage: '/images/blog/el-paraiso.png',
    coverImageAlt: '哥倫比亞考卡 El Paraíso 咖啡：熱衝擊處理法與手沖指南',
    tags: ['El Paraíso', '哥倫比亞咖啡', '處理法', '手沖咖啡', '咖啡產地'],
    readingTime: 6,
    relatedPosts: ['5', '4', '3']
  }
];

// Initialize blog posts in local storage, merging any new sample posts
const initializeBlogPosts = (): void => {
  if (typeof window !== 'undefined') {
    const storedPosts = localStorage.getItem(STORAGE_KEY);
    if (!storedPosts) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleBlogPosts));
    } else {
      // Merge new sample posts that don't exist in storage
      const existingPosts: BlogPost[] = JSON.parse(storedPosts);
      const existingIds = new Set(existingPosts.map(p => p.id));
      const newPosts = sampleBlogPosts.filter(p => !existingIds.has(p.id));
      if (newPosts.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...existingPosts, ...newPosts]));
      }
    }
  }
};

// Get all blog posts
export const getAllBlogPosts = (): BlogPost[] => {
  if (typeof window === 'undefined') {
    return sampleBlogPosts; // Return sample data during SSR
  }

  initializeBlogPosts(); // Ensure we have data
  const storedPosts = localStorage.getItem(STORAGE_KEY);
  return storedPosts ? JSON.parse(storedPosts) : [];
};

// Get a single blog post by slug
export const getBlogPostBySlug = (slug: string): BlogPost | null => {
  const posts = getAllBlogPosts();
  return posts.find(post => post.slug === slug) || null;
};

// Create a new blog post
export const createBlogPost = (postData: Omit<BlogPost, 'id' | 'slug' | 'readingTime'>): BlogPost => {
  const posts = getAllBlogPosts();
  
  // Generate a new unique ID
  const newId = (Math.max(...posts.map(post => parseInt(post.id)), 0) + 1).toString();
  
  // Generate slug from title
  const slug = generateSlug(postData.title);
  
  // Calculate reading time
  const readingTime = calculateReadingTime(postData.content);
  
  // Create new post
  const newPost: BlogPost = {
    id: newId,
    slug,
    readingTime,
    ...postData
  };
  
  // Save to storage
  const updatedPosts = [...posts, newPost];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
  }
  
  return newPost;
};

// Update an existing blog post
export const updateBlogPost = (postId: string, postData: Partial<BlogPost>): BlogPost | null => {
  const posts = getAllBlogPosts();
  const postIndex = posts.findIndex(post => post.id === postId);
  
  if (postIndex === -1) {
    return null;
  }
  
  // If content is updated, recalculate reading time
  let newReadingTime = posts[postIndex].readingTime;
  if (postData.content) {
    newReadingTime = calculateReadingTime(postData.content);
  }
  
  // If title is updated, regenerate slug
  let newSlug = posts[postIndex].slug;
  if (postData.title) {
    newSlug = generateSlug(postData.title);
  }
  
  // Update post
  const updatedPost: BlogPost = {
    ...posts[postIndex],
    ...postData,
    slug: newSlug,
    readingTime: newReadingTime
  };
  
  posts[postIndex] = updatedPost;
  
  // Save to storage
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }
  
  return updatedPost;
};

// Delete a blog post
export const deleteBlogPost = (postId: string): boolean => {
  const posts = getAllBlogPosts();
  const filteredPosts = posts.filter(post => post.id !== postId);
  
  if (filteredPosts.length === posts.length) {
    return false; // No post was removed
  }
  
  // Save to storage
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredPosts));
  }
  
  return true;
};

// Get blog posts by tag
export const getBlogPostsByTag = (tag: string): BlogPost[] => {
  const posts = getAllBlogPosts();
  return posts.filter(post => post.tags.includes(tag));
};

// Search blog posts
export const searchBlogPosts = (query: string): BlogPost[] => {
  if (!query.trim()) return [];

  const posts = getAllBlogPosts();
  const lowerQuery = query.toLowerCase();

  return posts.filter(post =>
    post.title.toLowerCase().includes(lowerQuery) ||
    post.content.toLowerCase().includes(lowerQuery) ||
    post.excerpt.toLowerCase().includes(lowerQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

// Get related blog posts
export const getRelatedBlogPosts = (postId: string): BlogPost[] => {
  const posts = getAllBlogPosts();
  const currentPost = posts.find(post => post.id === postId);

  if (!currentPost || !currentPost.relatedPosts) {
    return [];
  }

  // Get the blog posts for the related post IDs
  return currentPost.relatedPosts
    .map(relatedId => posts.find(post => post.id === relatedId))
    .filter((post): post is BlogPost => post !== undefined);
}; 