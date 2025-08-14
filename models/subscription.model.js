
import mongoose from "mongoose";
const subscriptionSchema= new mongoose.Schema(
    {
        name:{
            type:String,
            required:[true,"Subscription name is required"],
            trim:true,
            minLength:5,
            maxLength:100
        },
        price:{
            type:Number,
            required:[true,"Subscription price is required"],
            min:[0,"Subscription price must be positive"]
        },
        currency:{
            type:String,
            required:[true,"Subscription currency is required"],
            enum:["USD","EUR","GBP"],
            default:"USD"
        },
        frequency:{
            type:String,
            required:[true,"Subscription frequency is required"],
            enum:["monthly","yearly"],
            default:"monthly"
        },
        category:{
            type:String,
            required:[true,"Subscription category is required"],
            enum:["basic","standard","premium"],
            default:"basic"
        },
        status:{
            type:String,
            required:[true,"Subscription status is required"],
            enum:["active","inactive","expired"],
            default:"active"
        },
        startDate:{
            type:Date,
            required:[true,"Subscription start date is required"],
            validate:{
                validator: (value) => value <= new Date(),
                message: "Start date cannot be in the future"
            }
        },
        RenewalDate:{
            type:Date,
            validate:{
                validator: function (value) {
                    return value > this.startDate;
                },
                message: "Renewal date must be after start date"
            }
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:[true,"User is required for subscription"],
            index:true
        },
    },
    { timestamps: true }
)
subscriptionSchema.pre("save", function (next) {
    if(!this.RenewalDate){
        const renewalPeriod={
            monthly:30,
            yearly:365
        }
        this.RenewalDate = new Date(this.startDate);
        this.RenewalDate.setDate(this.RenewalDate.getDate() + renewalPeriod[this.frequency]);
    }
    if (this.RenewalDate> new Date()) {
        this.status = "expired";
    }
    next();
});
const Subscription= mongoose.model("Subscription", subscriptionSchema);

export default Subscription;
