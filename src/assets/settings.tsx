import * as React from "react"
import Svg, { Path } from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: title */

function BackButton({ width, height, color }) {
    return (
        <Svg width={width} height={height} viewBox="0 0 9 16">
            <Path
                d="M2.7 8l5.927-6.048a1.155 1.155 0 000-1.614 1.108 1.108 0 00-1.586 0L.326 7.19a1.158 1.158 0 00-.032 1.577l6.743 6.9a1.107 1.107 0 001.585 0 1.155 1.155 0 000-1.615L2.7 8z"
                fill={color}
                fillRule="nonzero"
            />
        </Svg>
    )
}

export default BackButton