
const { ObjectId } = require('mongodb');
const mongoose = require('mongoose');
const favourite = require('./favourite');

const homeSchema = mongoose.Schema({
  houseName: {
    type: String,
    required: true
  },
  price: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true
  },
  photoUrl: String,
  description: String
});


homeSchema.pre('findOneAndDelete', async function() {
  console.log("came to pre hook while deleting a home");

  const homeId = this.getQuery()._id;

  await favourite.deleteMany({ houseId: homeId });
});


module.exports = mongoose.model('Home' , homeSchema)
/*
*    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl;
    this.description = description;
      this._id = _id;

*
save()
find()
find()
 deleteById(homeId)

*/

