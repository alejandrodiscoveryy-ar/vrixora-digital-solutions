import { test } from "node:test";
import assert from "node:assert/strict";
import {parseVrixoraBrand} from "../src/lib/vrixora-brand.ts";
const root="dfb41cea-a812-46f2-b511-7a60bd3d78af/";
test("corporate identity accepts only its public icon and logo",()=>{
  const exterior=root+"favicon-11111111-1111-1111-1111-111111111111.png";
  const logo=root+"logo-22222222-2222-2222-2222-222222222222.webp";
  const result=parseVrixoraBrand([{asset_key:"exterior",object_path:exterior},{asset_key:"logo",object_path:logo},{asset_key:"mascot",object_path:logo}]);
  assert.deepEqual(Object.keys(result),["exterior","logo"]);
  assert.ok(result.exterior?.endsWith(exterior));
  assert.ok(result.logo?.endsWith(logo));
  assert.deepEqual(parseVrixoraBrand([{asset_key:"exterior",object_path:logo},{asset_key:"logo",object_path:"https://other.example/logo.png"}]),{});
});
