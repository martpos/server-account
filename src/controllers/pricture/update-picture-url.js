import profile_user from "../../schemas/creds-profile.js";

export const updatePictureURL = async (req, res) => {
  const { id } = req.params;
  const { url } = req.body;
  const data = {
    picture: {
      url,
    },
  };
  await profile_user.findOneAndUpdate({ createdBy: id }, data, { new: true });
  return res.json({
    message: "Your information has been updated",
    status: 200,
  });
};
