import CtLogo from "../atoms/CtLogo";
import HeaderAction from "../molecules/HeaderAction";
import HeaderMenu from "../molecules/HeaderMenu";
import HeaderMenuMobile from "../molecules/HeaderMenuMobile";

function HeaderOrganism() {
    return (
        <header className="border-grey-100 absolute top-0 right-0 flex w-full items-center justify-between border-b bg-white px-4 py-3 md:justify-evenly">
            <div className="flex items-center gap-2">
                <HeaderMenuMobile />
                <CtLogo />
            </div>

            <HeaderMenu />
            <HeaderAction />
        </header>
    );
}

export default HeaderOrganism;
