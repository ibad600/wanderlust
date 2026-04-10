const joi = require("joi");

module.exports.listingSchema = joi.object({
  listing: joi
    .object({
      title: joi.string().required(),
      description: joi.string().required(),
      location: joi.string().required(),
      country: joi.string().required(),
      price: joi.number().required().min(0),
      image: joi
        .object({
          filename: joi.string().default("default_image"),
          url: joi
            .string()
            .allow("")
            .default(
              "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            ),
        })
        .default({
          filename: "default_image",
          url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        }),
    })
    .required(),
});

// module.exports.listingSchema = listingSchema;

// review Schema

module.exports.reviewSchema = joi.object({
  review: joi
    .object({
      rating: joi.number().required().min(1).max(5),
      comment: joi.string().required(),
    })
    .required(),
});
