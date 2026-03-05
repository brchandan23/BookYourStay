const User = require("../models/user");
const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.signUser = async (req, res, next) => {
  try {
    let { fName, lName, username, email, password } = req.body;
    const newUser = new User({ fName, lName, email, username });
    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      res.status(200).json({ message: "User was registered and Login", user: registeredUser });
    });
  } catch (e) {
    res.status(401).json({ message: e.message });
  }
};

module.exports.loginUser = async (req, res, next) => {
  const user = await User.findOne({username: req.body.username});
  res.status(200).json({ message: "Welcome back to Wanderlust!", user: user });
};

module.exports.getCurrentUser = (req, res) => {
  res.status(200).json({ user: req.user || null });
};

module.exports.logoutUser = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.status(200).json({ message: "You are logged out!" });
  });
};

module.exports.updateFormRender = async (req, res, next) => {
  let { id } = req.params;
  let user = await User.findById(id);
  res.render("users/update.ejs", { user });
};
module.exports.updateAccount = async (req, res, next) => {
  try {
    let { id } = req.params;
    let { fName, lName, username, email } = req.body;
    const user = await User.findByIdAndUpdate(id, {
      fName: fName,
      lName: lName,
      username: username,
      email: email,
    });
    req.flash("success", "Your account updated successfully.");
    res.redirect("/profile");
  } catch (e) {
    req.flash("error", e.message);
    res.redirect(`/update-form/${req.user._id}`);
  }
};

module.exports.updatePassword = async (req, res, next) => {
  try {
    let { id } = req.params;
    const user = await User.findById(id);
    await user.changePassword(req.body.oldPassword, req.body.newPassword);
    await user.save();
    req.flash(
      "success",
      "Your account password has been successfully updated."
    );
    res.redirect("/profile");
  } catch (e) {
    req.flash("error", "Old password doesn't match.");
    res.redirect(`/update-form/${req.user._id}`);
  }
};

module.exports.updateImage = async (req, res, next) => {
  try {
    let { id } = req.params;
    let url = req.file.path;
    let filename = req.file.filename;
    let user = await User.findById(id);
    user.image = { url, filename };
    await user.save();
    req.flash("success", "Your account image has been successfully updated.");
    res.redirect("/profile");
  } catch (e) {
    req.flash("error", e.message);
    res.redirect(`/update-form/${req.user._id}`);
  }
};
module.exports.renderImageChangeForm = async (req, res, next) => {
  let { id } = req.params;
  let user = await User.findById(id);
  res.render("users/changeImage.ejs", { user });
};

module.exports.deleteAccount = async (req, res, next) => {
  try {
    let { id } = req.params;
    await Listing.deleteMany({ owner: id });
    await Review.deleteMany({ author: id });
    await User.findByIdAndDelete(id);
    // req.logout();
    req.flash("success", "Your account has been successfully deleted.");
    res.redirect("/listings");
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/listings");
  }
};
