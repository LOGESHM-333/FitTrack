const yogaPoses = [
    {
        "id": 1,
        "name": "Downward-Facing Dog",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=1",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 2,
        "name": "Mountain Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=2",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 3,
        "name": "Warrior I",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=3",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 4,
        "name": "Warrior II",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=4",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 5,
        "name": "Warrior III",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=5",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 6,
        "name": "Tree Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=6",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 7,
        "name": "Triangle Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=7",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 8,
        "name": "Bridge Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=8",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 9,
        "name": "Child's Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=9",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 10,
        "name": "Cobra Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=10",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 11,
        "name": "Plank Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=11",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 12,
        "name": "Chaturanga",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=12",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 13,
        "name": "Upward-Facing Dog",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=13",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 14,
        "name": "Chair Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=14",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 15,
        "name": "Half Moon Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=15",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 16,
        "name": "Crow Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=16",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 17,
        "name": "Camel Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=17",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 18,
        "name": "Boat Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=18",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 19,
        "name": "Bow Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=19",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 20,
        "name": "Pigeon Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=20",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 21,
        "name": "Seated Forward Bend",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=21",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 22,
        "name": "Standing Forward Bend",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=22",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 23,
        "name": "Extended Side Angle",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=23",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 24,
        "name": "Garland Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=24",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 25,
        "name": "Cow Face Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=25",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 26,
        "name": "Hero Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=26",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 27,
        "name": "Staff Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=27",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 28,
        "name": "Happy Baby Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=28",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 29,
        "name": "Corpse Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=29",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 30,
        "name": "Lotus Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=30",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 31,
        "name": "Easy Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=31",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 32,
        "name": "Cat Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=32",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 33,
        "name": "Cow Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=33",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 34,
        "name": "Eagle Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=34",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 35,
        "name": "Dancer's Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=35",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 36,
        "name": "Goddess Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=36",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 37,
        "name": "Lizard Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=37",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 38,
        "name": "Sphinx Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=38",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 39,
        "name": "Locust Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=39",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 40,
        "name": "Fish Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=40",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 41,
        "name": "Wheel Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=41",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 42,
        "name": "Wild Thing",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=42",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 43,
        "name": "Side Plank",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=43",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 44,
        "name": "Gate Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=44",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 45,
        "name": "Pyramid Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=45",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 46,
        "name": "Revolved Triangle",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=46",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 47,
        "name": "Revolved Side Angle",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=47",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 48,
        "name": "Half Lord of the Fishes",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=48",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 49,
        "name": "Lord of the Dance",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=49",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 50,
        "name": "King Pigeon",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=50",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 51,
        "name": "Monkey Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=51",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 52,
        "name": "Scale Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=52",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 53,
        "name": "Peacock Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=53",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 54,
        "name": "Crane Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=54",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 55,
        "name": "Firefly Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=55",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 56,
        "name": "Eight-Angle Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=56",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 57,
        "name": "Shoulder Stand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=57",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 58,
        "name": "Plow Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=58",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 59,
        "name": "Headstand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=59",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 60,
        "name": "Handstand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=60",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 61,
        "name": "Forearm Stand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=61",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 62,
        "name": "Scorpion Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=62",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 63,
        "name": "Tortoise Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=63",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 64,
        "name": "Sleeping Vishnu",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=64",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 65,
        "name": "Infinity Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=65",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 66,
        "name": "Heron Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=66",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 67,
        "name": "Marichi's Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=67",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 68,
        "name": "Noose Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=68",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 69,
        "name": "Lion Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=69",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 70,
        "name": "Frog Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=70",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 71,
        "name": "Thunderbolt Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=71",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 72,
        "name": "Knees-to-Chest",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=72",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 73,
        "name": "Supine Twist",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=73",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 74,
        "name": "Supported Headstand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=74",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 75,
        "name": "Half Frog",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=75",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 76,
        "name": "Half Camel",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=76",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 77,
        "name": "Wide-Angle Seated Forward Bend",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=77",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 78,
        "name": "Reclining Bound Angle",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=78",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 79,
        "name": "Legs-Up-The-Wall",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=79",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 80,
        "name": "Thread the Needle",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=80",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 81,
        "name": "Puppy Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=81",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 82,
        "name": "Dolphin Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=82",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 83,
        "name": "Reclining Hand-to-Big-Toe",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=83",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 84,
        "name": "Half Monkey",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=84",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 85,
        "name": "Standing Split",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=85",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 86,
        "name": "Extended Hand-to-Big-Toe",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=86",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 87,
        "name": " revolved abdomen",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=87",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 88,
        "name": "Reclining Hero",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=88",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 89,
        "name": "Supported Bridge",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=89",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 90,
        "name": "Half Bow",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=90",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 91,
        "name": "Intense Side Stretch",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=91",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 92,
        "name": "Revolved Half Moon",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=92",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 93,
        "name": "Side Crane",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=93",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 94,
        "name": "Ear Pressure Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=94",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 95,
        "name": "Embryo Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=95",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 96,
        "name": "Lotus in Shoulder Stand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=96",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 97,
        "name": "Upward Plank",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=97",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    },
    {
        "id": 98,
        "name": "Four-Limbed Staff",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=98",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate"
    },
    {
        "id": 99,
        "name": "Constructive Rest",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=99",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced"
    },
    {
        "id": 100,
        "name": "Wind-Relieving Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=100",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    }
];