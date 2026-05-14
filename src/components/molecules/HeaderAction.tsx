import React from "react";
import CtButton from "../atoms/CtButton";
import CtProfileCircleIcon from "../atoms/icons/CtProfileCircleIcon";
import CtSearchIcon from "../atoms/icons/CtSearchIcon";

function HeaderAction() {
    return (
        <div className="flex gap-2">
            <CtButton
                iconVariant="only"
                variant="transparent"
                className="border-grey-100 size-12 border"
            >
                <CtProfileCircleIcon height={32} width={32} />
            </CtButton>
            <CtButton
                iconVariant="only"
                variant="transparent"
                className="border-grey-100 size-12 border"
            >
                <CtSearchIcon height={32} width={32} />
            </CtButton>
        </div>
    );
}

export default HeaderAction;
