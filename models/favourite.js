// const fs = require("fs");
// const path = require("path");
// const rootDir = require("../utils/pathutil");

//     const favouriteDataPath = path.join(rootDir, "data", "favourite.json");

// //fake database
// const registeredHomes = [];
 

const { ObjectId } = require('mongodb');
const mongoose = require('mongoose')

const favouriteSchema = mongoose.Schema({
  houseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Home',
    required: true,
    unique: true
  }
})

module.exports = mongoose.model('Favourite', favouriteSchema);

// module.exports = class Favourite {

//   constructor(houseId){
//     this.houseId = houseId;
//   }

//   save(){
//     const db = getDB();
//     return db.collection('favourites').findOne({houseId: this.houseId}).then(existingFav => {
//       if(!existingFav){
//         return db.collection('favourites').insertOne(this);
//       }
//       return Promise.resolve();
//     })
//   }

//   static addToFavourite(homeId , callback) {
//     // Favourite.getFavourites((favourites) => {
      
//     //   if(favourites.includes(homeId)){
//     //    callback("Home is already marked favourite");
//     //   }else{
//     //     favourites.push(homeId);
//     //     fs.writeFile(favouriteDataPath, JSON.stringify(favourites),callback);
//     //   }
      
//     // });



//   }

//   static getFavourites(){
//     // fs.readFile(favouriteDataPath, (err, data) => {
//     //   callback(!err ? JSON.parse(data) : []);
//     // });const db = getDB();
// const db = getDB();
// return db.collection('favourites').find().toArray();


//   }

//      static deleteById(delhomeId) {
//       // Favourite.getFavourites(homeIds => {
//       //   homeIds = homeIds.filter(homeId => delhomeId !== homeId);
//       //   fs.writeFile(favouriteDataPath , JSON.stringify(homeIds),callback);
//       // })
//   const db = getDB();
//   return db.collection('favourites')
//   .deleteOne({houseId: delhomeId});
//     }
// };
