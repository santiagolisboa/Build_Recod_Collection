const recordCollection = {
  2548: {
    albumTitle: 'Slippery When Wet',
    artist: 'Bon Jovi',
    tracks: ['Let It Rock', 'You Give Love a Bad Name']
  },
  2468: {
    albumTitle: '1999',
    artist: 'Prince',
    tracks: ['1999', 'Little Red Corvette']
  },
  1245: {
    artist: 'Robert Palmer',
    tracks: []
  },
  5439: {
    albumTitle: 'ABBA Gold'
  }
};


function updateRecords(records, id, prop, value) {
  if (value === "") {
    // Rule 1: delete property if value is empty
    delete records[id][prop];
  } else if (prop === "tracks") {
    // Rule 2: handle tracks
    if (!records[id].hasOwnProperty("tracks")) {
      records[id].tracks = [];
    }
    records[id].tracks.push(value);
  } else {
    // Rule 3: set property to value
    records[id][prop] = value;
  }
  return records;
}

updateRecords(recordCollection, 5439, "artist", "ABBA");
console.log(recordCollection[5439].artist);
// → "ABBA"

updateRecords(recordCollection, 5439, "tracks", "Take a Chance on Me");
console.log(recordCollection[5439].tracks);
// → ["Take a Chance on Me"]

updateRecords(recordCollection, 2548, "artist", "");
console.log(recordCollection[2548].artist);
// → undefined (property removed)

updateRecords(recordCollection, 1245, "tracks", "Addicted to Love");
console.log(recordCollection[1245].tracks);
// → ["Addicted to Love"]

updateRecords(recordCollection, 2548, "tracks", "");
console.log(recordCollection[2548].tracks);
// → undefined (property removed)

updateRecords(recordCollection, 1245, "albumTitle", "Riptide");
console.log(recordCollection[1245].albumTitle);
// → "Riptide"