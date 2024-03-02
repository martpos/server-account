import account from "../../schemas/account.js";

export const updateAccount = async (req, res) => {
  try {
    const { name, last_name, username, person, country, email, auth } =
      req.body;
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
      message: {
        success: null,
        error: error.message,
      },
    });
  }
};
