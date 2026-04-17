import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const sampleMemories = [
  // Creative & Inspiring Memories
  {
    title: "Late night coding breakthrough",
    content: "Finally figured out that recursive algorithm that's been bugging me for weeks. The solution came to me at 2am while making coffee. Sometimes the best ideas come when you're not forcing them.",
    sourceType: "notes",
    sourceLabel: "Personal Notes",
    people: ["Alex", "Maya"],
    emotion: "inspired",
    location: "Home office",
    tags: ["coding", "breakthrough", "algorithms", "coffee"],
    importance: 85,
    embeddingHint: "coding breakthrough recursive algorithm late night inspiration",
    color: "#06E7F7",
    capturedAt: new Date('2024-03-15T02:30:00Z')
  },
  {
    title: "Maya's exhibition opening",
    content: "Maya's first solo art exhibition was incredible. Her piece about digital identity really resonated with me. The way she used light and shadow to represent our online vs offline selves was brilliant.",
    sourceType: "photos",
    sourceLabel: "Camera Roll",
    people: ["Maya", "Sarah", "David"],
    emotion: "inspired",
    location: "Downtown Gallery",
    tags: ["art", "exhibition", "friends", "identity"],
    importance: 90,
    embeddingHint: "art exhibition digital identity light shadow Maya creative inspiration",
    color: "#EC4899",
    capturedAt: new Date('2024-02-28T19:00:00Z')
  },
  {
    title: "Idea for memory constellation app",
    content: "What if we could visualize our memories like stars in a constellation? Each memory could be a node, connected by shared emotions, people, or themes. Could help people rediscover forgotten moments.",
    sourceType: "notes",
    sourceLabel: "Ideas Journal",
    people: [],
    emotion: "excited",
    tags: ["ideas", "app", "memories", "visualization", "constellation"],
    importance: 95,
    embeddingHint: "memory visualization constellation app idea rediscovery forgotten moments",
    color: "#8B5CF6",
    capturedAt: new Date('2024-01-12T14:22:00Z')
  },
  
  // Nostalgic & Personal Memories
  {
    title: "Dad's old recipe collection",
    content: "Found dad's handwritten recipe cards in the attic. His chicken tikka masala recipe has coffee stains and margin notes like 'Maya loves extra ginger'. These little details tell such a story.",
    sourceType: "photos",
    sourceLabel: "Family Photos",
    people: ["Dad", "Maya", "Mom"],
    emotion: "nostalgic",
    location: "Family home",
    tags: ["family", "recipes", "memories", "food", "handwriting"],
    importance: 95,
    embeddingHint: "father recipes handwritten family memories cooking heritage",
    color: "#F59E0B",
    capturedAt: new Date('2023-12-10T16:45:00Z')
  },
  {
    title: "Last conversation with grandma",
    content: "Grandma told me about her garden again today. She said the tomatoes remember her hands, and that's why they grow so well. I love how she personifies everything in her world.",
    sourceType: "notes",
    sourceLabel: "Personal Journal",
    people: ["Grandma"],
    emotion: "nostalgic",
    location: "Grandma's house",
    tags: ["family", "garden", "wisdom", "stories", "love"],
    importance: 100,
    embeddingHint: "grandmother garden tomatoes wisdom personification love family",
    color: "#10B981",
    capturedAt: new Date('2023-11-24T15:30:00Z')
  },
  
  // Anxious & Challenging Memories  
  {
    title: "Job interview anxiety",
    content: "Couldn't sleep before the big interview. Keep thinking about all the ways it could go wrong. Maya reminded me to focus on what I can control - my preparation and attitude.",
    sourceType: "messages",
    sourceLabel: "Text Messages",
    people: ["Maya"],
    emotion: "anxious",
    tags: ["job", "interview", "anxiety", "preparation", "support"],
    importance: 70,
    embeddingHint: "job interview anxiety preparation control attitude support Maya",
    color: "#EF4444",
    capturedAt: new Date('2024-02-15T23:15:00Z')
  },
  {
    title: "Moving day stress",
    content: "Everything that could go wrong did. Lost the apartment keys, moving truck was late, it started raining. But Alex and Sarah showed up with pizza and helped until midnight.",
    sourceType: "notes",
    sourceLabel: "Life Updates",
    people: ["Alex", "Sarah"],
    emotion: "anxious",
    location: "New apartment",
    tags: ["moving", "stress", "friends", "help", "support"],
    importance: 75,
    embeddingHint: "moving day stress rain friends help support community",
    color: "#6B7280",
    capturedAt: new Date('2023-09-22T20:00:00Z')
  },
  
  // Learning & Growth Memories
  {
    title: "First machine learning model",
    content: "Deployed my first ML model to production today! It's just a simple recommendation system, but seeing real users interact with something I built feels magical.",
    sourceType: "notes",
    sourceLabel: "Work Journal",
    people: ["Alex", "Team"],
    emotion: "excited",
    tags: ["machine learning", "deployment", "first time", "pride", "growth"],
    importance: 88,
    embeddingHint: "machine learning model production deployment recommendation system achievement",
    color: "#06E7F7",
    capturedAt: new Date('2024-04-02T16:30:00Z')
  },
  {
    title: "Learning to meditate",
    content: "Week 3 of daily meditation. Still find my mind wandering constantly, but I'm getting better at noticing when it happens. The 10-minute sessions feel less impossible now.",
    sourceType: "notes",
    sourceLabel: "Wellness Journal",
    people: [],
    emotion: "calm",
    tags: ["meditation", "mindfulness", "practice", "growth", "self-care"],
    importance: 65,
    embeddingHint: "meditation practice mindfulness mind wandering growth self improvement",
    color: "#8B5CF6",
    capturedAt: new Date('2024-03-28T07:00:00Z')
  },
  
  // Social & Connection Memories
  {
    title: "Game night with the crew",
    content: "Best game night in months! We played Wingspan until 2am. Sarah's competitive streak came out when she got the 'bird researcher' card. Maya made her famous chocolate chip cookies.",
    sourceType: "photos",
    sourceLabel: "Social",
    people: ["Sarah", "Maya", "David", "Alex"],
    emotion: "happy",
    location: "Sarah's apartment",
    tags: ["friends", "games", "food", "laughter", "tradition"],
    importance: 80,
    embeddingHint: "game night friends Wingspan competitive cookies laughter social",
    color: "#F59E0B",
    capturedAt: new Date('2024-03-09T02:15:00Z')
  },
  {
    title: "Coffee with an old friend",
    content: "Ran into Lisa at the coffee shop. We hadn't talked in 2 years but picked up right where we left off. Talked about her new job in Portland and my coding projects.",
    sourceType: "notes",
    sourceLabel: "Social Notes",
    people: ["Lisa"],
    emotion: "warm",
    location: "Corner Cafe",
    tags: ["friends", "reconnection", "coffee", "catch up", "Portland"],
    importance: 70,
    embeddingHint: "old friend Lisa coffee shop reconnection Portland conversation",
    color: "#10B981",
    capturedAt: new Date('2024-01-18T11:30:00Z')
  },
  
  // Creative Project Memories
  {
    title: "Sketches for the memory app UI",
    content: "Spent the morning sketching interface ideas. The constellation view is starting to take shape. Each memory could pulse with different intensities based on emotional weight.",
    sourceType: "photos",
    sourceLabel: "Sketches",
    people: [],
    emotion: "creative",
    tags: ["design", "sketching", "UI", "constellation", "app development"],
    importance: 82,
    embeddingHint: "UI sketches constellation memory app interface design emotional weight",
    color: "#EC4899",
    capturedAt: new Date('2024-01-25T09:45:00Z')
  },
  {
    title: "Maya's feedback on prototypes",
    content: "Showed Maya the early prototypes. She loved the constellation idea but suggested adding temporal clustering - memories from the same time period should orbit closer together.",
    sourceType: "messages",
    sourceLabel: "Design Feedback",
    people: ["Maya"],
    emotion: "collaborative",
    tags: ["feedback", "prototypes", "design", "temporal", "collaboration"],
    importance: 75,
    embeddingHint: "Maya feedback prototypes constellation temporal clustering design collaboration",
    color: "#8B5CF6",
    capturedAt: new Date('2024-02-08T14:20:00Z')
  },
  
  // Travel & Adventure Memories
  {
    title: "Mountain hiking trip",
    content: "The view from the summit was breathtaking. Spent an hour just sitting in silence, watching clouds move across the valley. Felt so small and connected to everything at once.",
    sourceType: "photos",
    sourceLabel: "Adventure",
    people: ["Alex", "David"],
    emotion: "peaceful",
    location: "Mount Wilson",
    tags: ["hiking", "mountains", "nature", "peace", "perspective"],
    importance: 85,
    embeddingHint: "mountain hiking summit view clouds valley silence connection nature",
    color: "#10B981",
    capturedAt: new Date('2023-08-12T16:00:00Z')
  }
]

const sampleCollections = [
  {
    name: "Creative Sparks",
    description: "Moments of inspiration and breakthrough ideas that shaped my projects",
    theme: "inspiration",
    color: "#06E7F7"
  },
  {
    name: "Maya Memories", 
    description: "Special moments with Maya - from art exhibitions to late night conversations",
    theme: "friendship",
    color: "#EC4899"
  },
  {
    name: "Family Stories",
    description: "Precious memories with family that I want to preserve and remember",
    theme: "family",
    color: "#F59E0B"
  },
  {
    name: "Learning Journey",
    description: "Milestones and reflections from my ongoing journey of growth and learning",
    theme: "growth", 
    color: "#8B5CF6"
  }
]

async function main() {
  console.log('🌟 Starting Memory Atlas seed...')
  
  // Clean existing data
  await prisma.shareArtifactMemory.deleteMany()
  await prisma.shareArtifact.deleteMany()
  await prisma.clusterMemory.deleteMany()
  await prisma.cluster.deleteMany()
  await prisma.collectionMemory.deleteMany()
  await prisma.collection.deleteMany()
  await prisma.patternAnnotation.deleteMany()
  await prisma.timelineGroup.deleteMany()
  await prisma.memory.deleteMany()

  // Create memories
  console.log('📝 Creating sample memories...')
  const createdMemories = []
  for (const memory of sampleMemories) {
    const created = await prisma.memory.create({
      data: {
        ...memory,
        people: JSON.stringify(memory.people),
        tags: JSON.stringify(memory.tags),
        createdAt: memory.capturedAt || new Date(),
      }
    })
    createdMemories.push(created)
  }
  console.log(`✅ Created ${createdMemories.length} memories`)

  // Create collections and add memories
  console.log('📚 Creating collections...')
  const createdCollections = []
  for (const collection of sampleCollections) {
    const created = await prisma.collection.create({
      data: collection
    })
    createdCollections.push(created)
  }

  // Add memories to collections with thematic grouping
  const creativeSparks = createdCollections[0]
  const mayaMemories = createdCollections[1] 
  const familyStories = createdCollections[2]
  const learningJourney = createdCollections[3]

  // Creative Sparks collection
  const creativeMemoryIds = createdMemories
    .filter(m => m.title.includes('breakthrough') || m.title.includes('Idea for memory') || m.title.includes('Sketches') || m.title.includes('machine learning'))
    .map(m => m.id)
  
  for (const memoryId of creativeMemoryIds) {
    await prisma.collectionMemory.create({
      data: {
        collectionId: creativeSparks.id,
        memoryId: memoryId
      }
    })
  }

  // Maya Memories collection  
  const mayaMemoryIds = createdMemories
    .filter(m => JSON.parse(m.people as string).includes('Maya'))
    .map(m => m.id)

  for (const memoryId of mayaMemoryIds) {
    await prisma.collectionMemory.create({
      data: {
        collectionId: mayaMemories.id,
        memoryId: memoryId
      }
    })
  }

  // Family Stories collection
  const familyMemoryIds = createdMemories
    .filter(m => m.title.includes('Dad') || m.title.includes('grandma') || m.title.includes('Family'))
    .map(m => m.id)

  for (const memoryId of familyMemoryIds) {
    await prisma.collectionMemory.create({
      data: {
        collectionId: familyStories.id,
        memoryId: memoryId
      }
    })
  }

  // Learning Journey collection
  const learningMemoryIds = createdMemories
    .filter(m => m.title.includes('learning') || m.title.includes('First machine') || m.title.includes('meditate'))
    .map(m => m.id)

  for (const memoryId of learningMemoryIds) {
    await prisma.collectionMemory.create({
      data: {
        collectionId: learningJourney.id,
        memoryId: memoryId
      }
    })
  }

  // Update collection memory counts
  for (const collection of createdCollections) {
    const count = await prisma.collectionMemory.count({
      where: { collectionId: collection.id }
    })
    await prisma.collection.update({
      where: { id: collection.id },
      data: { memoryCount: count }
    })
  }

  console.log(`✅ Created ${createdCollections.length} collections`)

  // Create sample clusters for constellation view
  console.log('🌌 Creating memory clusters...')
  const clusters = [
    {
      title: "Creative Breakthroughs",
      summary: "Moments of inspiration and creative problem-solving",
      emotion: "inspired",
      people: JSON.stringify(["Maya", "Alex"]),
      score: 0.9,
      centerX: 0.3,
      centerY: 0.2
    },
    {
      title: "Family Connections", 
      summary: "Precious memories with family members",
      emotion: "nostalgic",
      people: JSON.stringify(["Dad", "Grandma", "Mom"]),
      score: 0.95,
      centerX: 0.7,
      centerY: 0.4
    },
    {
      title: "Friend Adventures",
      summary: "Fun times and meaningful connections with friends", 
      emotion: "happy",
      people: JSON.stringify(["Maya", "Sarah", "Alex", "David"]),
      score: 0.85,
      centerX: 0.5,
      centerY: 0.8
    },
    {
      title: "Growth Moments",
      summary: "Learning experiences and personal development",
      emotion: "reflective", 
      people: JSON.stringify([]),
      score: 0.8,
      centerX: 0.2,
      centerY: 0.6
    }
  ]

  for (const cluster of clusters) {
    await prisma.cluster.create({ data: cluster })
  }

  console.log(`✅ Created ${clusters.length} clusters`)

  // Create timeline groups
  console.log('📅 Creating timeline groups...')
  const timelineGroups = [
    {
      label: "Summer 2023",
      startDate: new Date('2023-06-01'),
      endDate: new Date('2023-08-31'),
      memoryIds: JSON.stringify(createdMemories.slice(0, 3).map(m => m.id)),
      summary: "A season of exploration and mountain adventures",
      patternTags: JSON.stringify(["adventure", "nature", "friendship"])
    },
    {
      label: "Winter Reflections", 
      startDate: new Date('2023-12-01'),
      endDate: new Date('2024-02-29'),
      memoryIds: JSON.stringify(createdMemories.slice(3, 7).map(m => m.id)),
      summary: "A time of family connections and creative planning",
      patternTags: JSON.stringify(["family", "planning", "creativity"])
    },
    {
      label: "Spring Growth",
      startDate: new Date('2024-03-01'), 
      endDate: new Date('2024-04-17'),
      memoryIds: JSON.stringify(createdMemories.slice(7).map(m => m.id)),
      summary: "Recent breakthroughs and learning milestones",
      patternTags: JSON.stringify(["growth", "achievement", "breakthrough"])
    }
  ]

  for (const group of timelineGroups) {
    await prisma.timelineGroup.create({ data: group })
  }

  console.log(`✅ Created ${timelineGroups.length} timeline groups`)

  // Create pattern annotations  
  console.log('🔍 Creating pattern annotations...')
  const patterns = [
    {
      type: "recurring-person",
      label: "Maya Connection",
      description: "Maya appears frequently in creative and social memories, suggesting she's a key collaborator and friend",
      relatedMemoryIds: JSON.stringify(mayaMemoryIds)
    },
    {
      type: "inspiration-spike", 
      label: "Creative Peak",
      description: "January-February 2024 shows high creative activity with app ideas and breakthrough moments",
      relatedMemoryIds: JSON.stringify(creativeMemoryIds.slice(0, 2))
    },
    {
      type: "emotional-shift",
      label: "Growing Confidence",
      description: "Progression from anxiety about job interviews to excitement about ML deployment shows growing professional confidence",
      relatedMemoryIds: JSON.stringify([createdMemories[5].id, createdMemories[7].id])
    }
  ]

  for (const pattern of patterns) {
    await prisma.patternAnnotation.create({ data: pattern })
  }

  console.log(`✅ Created ${patterns.length} pattern annotations`)

  console.log('🌟 Seed completed successfully!')
  console.log(`📊 Summary:`)
  console.log(`   - ${createdMemories.length} memories`)
  console.log(`   - ${createdCollections.length} collections`) 
  console.log(`   - ${clusters.length} clusters`)
  console.log(`   - ${timelineGroups.length} timeline groups`)
  console.log(`   - ${patterns.length} pattern annotations`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })