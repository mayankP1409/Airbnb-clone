const Favourite = require("../models/favourite");
const Home = require("../models/home");


exports.getIndex = (req, res, next) => {
  Home.find().then(registeredHomes => {
    res.render("store/index", {
      registeredHomes: registeredHomes,
        pageTitle: "Airbnb Home",
        currentPage: "index",
        isLoggedIn: req.isLoggedIn,
        user: req.session.user,
      })
  });
};

exports.getHomes = (req, res, next) => {
  Home.find().then(registeredHomes => {
    res.render("store/home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Homes List",
      currentPage: "Home",
      isLoggedIn: req.isLoggedIn,
      user: req.session.user,
    })
});
};

exports.getBookings = (req, res, next) => {
    res.render("store/bookings", {
      pageTitle: "My Bookings",
      currentPage: "Bookings",
      isLoggedIn: req.isLoggedIn,
      user: req.session.user,
    })
  };

exports.getFavouriteList = (req, res, next) => {
  Favourite.find()
  .populate('houseId')
  .then(favourites => {
   const favouriteHomes = favourites
  .map(fav => fav.houseId)
  .filter(home => home !== null);

   
      res.render("store/favourite-list", {
        favouriteHomes : favouriteHomes,
        pageTitle: "My Favourites",
        currentPage: "favourites",
        isLoggedIn: req.isLoggedIn,
        user: req.session.user,
      })
  })
};


exports.postAddToFavourite = (req ,res , next) => {
const homeId = req.body.id;
Favourite.findOne({houseId: homeId}).then((fav) => {
  if(fav){
    console.log("Already marked as favourite");
  }else {
    fav = new Favourite({houseId: homeId});
    fav.save().then((result) => {
      console.log("Fav added",result);
    });
  }
  res.redirect("/favourites");
}).catch(err => {
  console.log("Error while marking favourite", err);
});
}


exports.getHomeDetails = (req, res, next) => {
const homeId = req.params.homeId;
console.log("At home details page " , homeId)
console.log("Received ID:", homeId);
Home.findById(homeId).then(home => {
  if(!home){
    console.log("home not found");
    res.redirect("/homes");
  }else{

    console.log("home found")
    console.log("home details " , home)
    res.render("store/home-detail", {
       home: home,
       pageTitle: "Home Detail",
       currentPage: "Home",
       isLoggedIn: req.isLoggedIn,
       user: req.session.user,
     })
  }
})
};


exports.postRemoveFromFavourite = (req ,res , next) => {
  const homeId = req.params.homeId;
  Favourite.findOneAndDelete({houseId: homeId}).then(result => {
    console.log('Fav removed: ' , result);
  }).catch(err => {
    console.log("error while removing favourite:" , err)
  }).finally(() => {
    res.redirect("/favourites")
  })
}

// res.render('home' , {registeredHomes: registeredHomes , pageTitle: 'Airbnb Home' , currentPage: 'Home'})

// exports.registeredHomes = registeredHomes
