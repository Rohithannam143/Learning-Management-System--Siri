import {test} from "node:test";
import assert from "node:assert/strict";
import Course from "./Course.js";

test("course schema does not expose pricing or payment fields",()=>{
 assert.equal(Course.schema.path("price"),undefined);
 assert.equal(Course.schema.path("payment"),undefined);
});
