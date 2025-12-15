import React from 'react'
import { twMerge } from 'tailwind-merge'
import PropTypes from 'prop-types'
import Ripples from "react-ripples";
const Button = ({ className, buttonName, onclick, RipplesClassName }) => {
    return (
        <div>
            <Ripples className={twMerge(`rounded transform-all hover:scale-105 duration-300 w-full`, RipplesClassName)}>
                <button type="button" onClick={(e) => { e.preventDefault(); onclick() }} className={twMerge(`bg-blue-500 px-2 py-1 text-center cursor-pointer text-nowrap`, className)}>{buttonName || "Click Me"}</button>
            </Ripples>
        </div>
    )
}

Button.PropTypes = {
    className: PropTypes.string.isRequired,
    buttonName: PropTypes.string.isRequired,
    onclick: PropTypes.func
}

export default Button
