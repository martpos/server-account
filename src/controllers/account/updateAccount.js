import account from "../../schemas/account.js";

export const updateAccount = async (req, res) => {
  try {
    const { name, last_name, username, person, country, email, auth } =
      req.body;

    console.log(username);

    if (username) {
      const usernameFound = await account.findOne({ username });
      if (usernameFound && usernameFound.auth.id !== auth.id) {
        return res.json({
          message: "Username not available",
          status: 409,
        });
      }
    }

    const dataUpdated = {
      name,
      last_name,
      username,
      person,
      country,
      email,
    };

    const updatedAccount = await account.findOneAndUpdate(
      { "auth.id": auth.id },
      dataUpdated,
      { new: true }
    );

    if (!updatedAccount) {
      return res.json({
        message: "Account not found",
        status: 404,
      });
    }

    return res.json({
      message: "Your information has been updated",
      status: 200,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: 500,
      message: "Internal server error",
    });
  }
};
