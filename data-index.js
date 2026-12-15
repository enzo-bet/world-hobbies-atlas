// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  hobby: { n: "Hobbies and pastimes", count: 75, min: 8, person: 0, f: ["Type of", "Uses"] },
  craft: { n: "Crafts and handicrafts", count: 151, min: 6, person: 0, f: ["Type of", "Uses", "Made of"] },
  needle: { n: "Needlework and stitches", count: 84, min: 4, person: 0, f: ["Type of"] },
  collect: { n: "Collecting", count: 27, min: 4, person: 0, f: ["Type of"] },
  outdoor: { n: "Outdoor activities", count: 37, min: 8, person: 0, f: ["Type of"] },
  dance: { n: "Dances and dance styles", count: 421, min: 10, person: 0, f: ["Type of", "Music"] }
};
