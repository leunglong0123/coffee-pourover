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