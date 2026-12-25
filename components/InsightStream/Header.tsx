import Logo from "../Logo";
import ActionButton from "./ActionButton";
import { CommandSign } from "./CommandBar";
import ToggleSideBar from "./ToggleMenu";

const Header = async () => {
    return (
        <header className='w-full border-b border-gray-600 p-3 bg-black flex items-center justify-between'>
            <CommandSign />
            <ToggleSideBar />
            <ActionButton />
        </header>
    )
}

export default Header