import account from "../../schemas/account.js";

export const updateAccount = async (req, res) => {
  try {
    const { name, last_name, username, person, country, email, auth } =
      req.body;

    if (username !== undefined) {
      const usernameFound = await account.findOne({ username: username });
      if (
        (usernameFound.username === username &&
          usernameFound.auth.id === auth.id) === false
      ) {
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

    await account.findOneAndUpdate({ "auth.id": auth.id }, dataUpdated, {
      new: true,
    });
    return res.json({
      message: "Your information has been updated",
      status: 200,
    });
  } catch (error) {
    return res.json({
      status: 500,
      message: error.message,
    });
  }
};
