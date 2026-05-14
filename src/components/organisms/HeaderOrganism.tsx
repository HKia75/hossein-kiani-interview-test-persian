import CtLogo from "../atoms/CtLogo";
import HeaderAction from "../molecules/HeaderAction";
import HeaderMenu from "../molecules/HeaderMenu";

function HeaderOrganism() {
    return (
        <header className="border-grey-100 absolute top-0 right-0 flex w-full items-center justify-between border-b bg-white px-4 py-3 md:justify-evenly">
            <CtLogo />

            <HeaderMenu />

            <HeaderAction />
        </header>
    );
}

export default HeaderOrganism;
