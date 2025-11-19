// ======================
// Page Data
// ======================
// Modify this array to add, remove, or edit pages

const pages = [
    {
        id: 1,
        name: 'Downtown Office',
        description: 'Main corporate headquarters located in the city center. Easily accessible by public transit.',
        transportationType: 'train',
        url: 'https://example.com/downtown-office'
    },
    {
        id: 2,
        name: 'Suburban Branch',
        description: 'Our suburban location with ample parking space for visitors and employees.',
        transportationType: 'car',
        url: 'https://example.com/suburban-branch'
    },
    {
        id: 3,
        name: 'Beach Resort',
        description: 'Luxury beachfront property accessible by boat from the mainland.',
        transportationType: 'boat',
        url: 'https://example.com/beach-resort'
    },
    {
        id: 4,
        name: 'Mountain Retreat',
        description: 'Scenic hiking destination with beautiful trails and nature walks.',
        transportationType: 'walk',
        url: 'https://example.com/mountain-retreat'
    },
    {
        id: 5,
        name: 'International Hub',
        description: 'Global headquarters accessible via major international airports.',
        transportationType: 'airplane',
        url: 'https://example.com/international-hub'
    },
    {
        id: 6,
        name: 'University Campus',
        description: 'Eco-friendly campus with bike lanes and rental stations throughout.',
        transportationType: 'bicycle',
        url: 'https://example.com/university-campus'
    },
    {
        id: 7,
        name: 'Shopping District',
        description: 'Major shopping area with regular bus routes and stops.',
        transportationType: 'bus',
        url: 'https://example.com/shopping-district'
    },
    {
        id: 8,
        name: 'Tech Park',
        description: 'Innovation district popular with motorcycle commuters.',
        transportationType: 'motorcycle',
        url: 'https://example.com/tech-park'
    },
    {
        id: 9,
        name: 'Historic District',
        description: 'Pedestrian-friendly area with cobblestone streets and walking tours.',
        transportationType: 'walk',
        url: 'https://example.com/historic-district'
    },
    {
        id: 10,
        name: 'Railway Station',
        description: 'Central transportation hub connecting multiple train lines.',
        transportationType: 'train',
        url: 'https://example.com/railway-station'
    }
];

// Transportation display names
const transportNames = {
    bicycle: 'Bicycle',
    car: 'Car',
    train: 'Train',
    walk: 'Walk',
    airplane: 'Airplane',
    bus: 'Bus',
    boat: 'Boat',
    motorcycle: 'Motorcycle'
};
