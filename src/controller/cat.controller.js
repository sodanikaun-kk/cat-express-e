import Cat from "../models/Cat.js";


export const createCat = async (req, res) => {
    try {
        const result = await Cat.create(req.body);

        res.status(201).json({
            message: "Cat created successfully!",
            result
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


export const findAllCats = async (req, res) => {
    try {
        const result = await Cat.find();

        res.status(200).json({
            message: "Get all cats successfully!",
            result
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


export const findOneCat = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await Cat.findById(id);

        if (!result) {
            return res.status(404).json({
                message: "Cat not found!"
            });
        }

        res.status(200).json({
            message: "Get cat successfully!",
            result
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


export const updateCat = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await Cat.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!result) {
            return res.status(404).json({
                message: "Cat not found!"
            });
        }

        res.status(200).json({
            message: "Cat updated successfully!",
            result
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


export const removeCat = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await Cat.findByIdAndDelete(id);

        if (!result) {
            return res.status(404).json({
                message: "Cat not found!"
            });
        }

        res.status(200).json({
            message: "Cat removed successfully!",
            result
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};