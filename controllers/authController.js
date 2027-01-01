const { render } = require("ejs");
const { check, validationResult } = require("express-validator");
const User = require("../models/user");
const bcrypt = require("bcryptjs");

exports.getLogin = (req, res, next) => {
  res.render("auth/login", {
    pageTitle: "Login",
    currentPage: "login",
    isLoggedIn: false,
    errors: [],
    oldInput: {email: ""},
    user: {},
  });
};

// exports.postLogin = async (req,res,next) => {
//     console.log("=== postLogin started ===");
//   const{email , password} = req.body;
//     console.log("Email:", email);
//   const user = await User.findOne({email});
//       console.log("User:", user);
//   if(!user) {
//     return res.status(422).render("auth/login" , {
//       pageTitle: "Login",
//       currentPage: "login",
//       isLoggedIn: false,
//       errors: ["User does not exist"],
//       oldInput: {email},
//       user: {},
//     });
//   }

//   const isMatch = await bcrypt.compare(password , user.password);
//   if(!isMatch) {
//        return res.status(422).render("auth/login" , {
//       pageTitle: "Login",
//       currentPage: "login",
//       isLoggedIn: false,
//       errors: ["Invalid Password"],
//       oldInput: {email},
//       user: {},
//     });
//   }

//   req.session.isLoggedIn = true;
//   req.session.user = user;
//   await req.session.save();
//   console.log("Session after login:", req.session);
//   res.redirect("/");  
// }




exports.postLogin = async (req, res, next) => {
    try {
        console.log("1. Login started");

        const { email, password } = req.body;

        console.log("2. Finding user...");
        const user = await User.findOne({ email });

        console.log("3. User:", user);

        if (!user) {
            console.log("4. User not found");
            return res.status(422).render("auth/login", {
                pageTitle: "Login",
                currentPage: "login",
                isLoggedIn: false,
                errors: ["User does not exist"],
                oldInput: { email },
                user: {},
            });
        }

        console.log("5. Comparing password...");
        const isMatch = await bcrypt.compare(password, user.password);

        console.log("6. Match:", isMatch);

        if (!isMatch) {
            console.log("7. Password incorrect");
            return res.status(422).render("auth/login", {
                pageTitle: "Login",
                currentPage: "login",
                isLoggedIn: false,
                errors: ["Invalid Password"],
                oldInput: { email },
                user: {},
            });
        }

        console.log("8. Saving session...");

        req.session.isLoggedIn = true;
        
        req.session.user = {
    _id: user._id.toString(),
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    userType: user.userType
};

        console.log("Before save:", req.session);

       req.session.save(err => {
    console.log("Save error:", err);

    if (err) {
        return next(err);
    }

    console.log("Session saved successfully!");
    console.log("Login Session ID:", req.sessionID);

    res.redirect("/");
});

    } catch (err) {
        console.log("ERROR:", err);
    }
};







exports.postLogout = (req , res , next) => {
  req.session.destroy(() => {
    res.redirect("/login");

  })
}

exports.getSignup = (req , res, next) => {
   res.render("auth/signup", {
    pageTitle: "Signup",
    currentPage: "signup",
    isLoggedIn: false,
    errors: [],
    oldInput: {firstName: "" , lastName: "" , email: "" , userType: ""},
    user : {},
  });
}

exports.postSignup = [
check("firstName")
.trim()
.isLength({min: 2})
.withMessage("First Name should be atleast 2 character long")
.matches(/^[A-Za-z\s]+$/)
.withMessage("First Name should contain only alphabets"),

check("lastName")
.matches(/^[A-Za-z\s]+$/)
.withMessage("First Name should contain only alphabets"),

check("password")
.isLength({min: 8})
.withMessage("password should be atleast 8 characters long")
.matches(/[A-Z]/)
.withMessage("password should be atleast one uppercase letter")
.matches(/[a-z]/)
.withMessage("password should be atleast one lowercase letter")
.matches(/[0-9]/)
.withMessage("password should be atleast one number")
.matches(/[!@&]/)
.withMessage("password should be atleast one special character")
.trim(),

check("confirm_password")
.trim()
.custom((value , {req}) => {
  if(value !== req.body.password) {
    throw new Error("Passwords do not match");
  }
  return true;
}),

check("userType")
.notEmpty()
.withMessage("plese select a user type")
.isIn(['guest' , 'host'])
.withMessage("Invalid user type"),

check("terms")
.notEmpty()
.withMessage("Please accept the term and conditions")
.custom((value , {req}) => {
  if(value !== "on") {
    throw new Error("Please accept the terms and conditions");
  }
  return true;
}),


(req , res, next) => {
  const {firstName , lastName , email , password , userType} = req.body;

  console.log(req.body);
  console.log(validationResult(req).array());

  const errors = validationResult(req);
  if(!errors.isEmpty()){
    return res.status(422).render('auth/signup' , {
      pageTitle: 'signup',
      currentPage: "signup",
      isLoggedIn: false,
      errors:errors.array().map(err => err.msg),
      oldInput: {firstName, lastName, email, userType},
      user: {},
    });
  }

  bcrypt.hash(password ,12).then(hashedPassword=> {
    const user = new User({firstName , lastName , email, password:hashedPassword , userType});
    return user.save();
  }).then(() => {
    res.redirect("/login");
  }).catch(err => {
    return res.status(422).render("auth/signup" , {
      pageTitle: "Signup",
      currentPage: "signup",
      isLoggedIn: false,
      errors: [err.message],
      oldInput: {firstName , lastName , email , userType},
      user: {},
    });
  });

}]