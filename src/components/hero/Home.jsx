import Navbar from "../navbar/Navbar";
import ShowEmp from "../showEmp/ShowEmp";

export default function Home() {
    return (
        <div className="home-cont">
            <Navbar />
            <ShowEmp />
        </div>
    );
}