import { describe, expect } from "chai";
import { describe } from "mocha";

describe("findOdd", () => {
    it(findOdd([7]) ,() =>{
        expect(findOdd([7])).to.equal(7);
    });

    it(findOdd([0]) ,() =>{
        expect(findOdd([0])).to.equal(0);
    });

     it(findOdd([1,1,2]) ,() =>{
        expect(findOdd([1,1,2])).to.equal(2);
    });

    it(findOdd([0,1,0,1,0]) ,() =>{
        expect(findOdd([0,1,0,1,0])).to.equal(0);
    });

    it(findOdd([1,2,2,3,3,3,4,3,3,2,1]) ,() =>{
        expect(findOdd([1,2,2,3,3,3,4,3,3,2,1])).to.equal(4);
    });

})