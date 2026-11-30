import {afterEach,describe,expect,it,vi} from "vitest";
import {fireEvent,render,screen,waitFor} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";
import CoursesPage from "./pages/CoursesPage";
import LandingPage from "./pages/LandingPage";
afterEach(()=>vi.unstubAllGlobals());
const catalogue=[
 {_id:"react-1",title:"React.js Complete Guide",category:"Web Development",description:"Learn React components and hooks in practical projects.",level:"Beginner",lessons:[{},{}],instructor:{name:"Ananya Rao"}},
 {_id:"python-1",title:"Python for Data Science",category:"Data Science",description:"Learn Python data analysis and visualization.",level:"Intermediate",lessons:[{}],instructor:{name:"Arjun Reddy"}}
];
describe("EduSphere LMS",()=>{
 it("renders the public landing page",()=>{
  render(<MemoryRouter><LandingPage/></MemoryRouter>);
  expect(screen.getByRole("heading",{name:/your next skill starts here/i})).toBeInTheDocument();
 });
 it("requests and displays published courses from the API",async()=>{
  vi.stubGlobal("fetch",vi.fn(async()=>new Response(JSON.stringify({items:catalogue}),{status:200,headers:{"Content-Type":"application/json"}})));
  render(<MemoryRouter><CoursesPage/></MemoryRouter>);
  expect(await screen.findByText("React.js Complete Guide")).toBeInTheDocument();
  expect(screen.getByText("Python for Data Science")).toBeInTheDocument();
 });
 it("sends the selected search query to the course API",async()=>{
  const fetchMock=vi.fn(async(input:RequestInfo|URL)=>{
   const url=new URL(String(input),"http://localhost");
   const q=url.searchParams.get("q")||"";
   const items=catalogue.filter(c=>c.title.toLowerCase().includes(q.toLowerCase()));
   return new Response(JSON.stringify({items}),{status:200,headers:{"Content-Type":"application/json"}});
  });
  vi.stubGlobal("fetch",fetchMock);
  render(<MemoryRouter><CoursesPage/></MemoryRouter>);
  const search=screen.getByRole("textbox",{name:/search courses/i});
  fireEvent.change(search,{target:{value:"React"}});
  expect(await screen.findByText("React.js Complete Guide")).toBeInTheDocument();
  await waitFor(()=>expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining("q=React"),expect.any(Object)));
 });
});