import React from 'react'
import { Text } from 'react-native'
export default function CustomText({ fontFamily, opacity, maxWidth, selectable, ellipsizeMode, numberOfLines, flex, flexWrap, margin, size, color, text, weight, paddingLeft, paddingRight, marginVertical, paddingHorizontal, textWrap, lineHeight, marginBottom, alignSelf, letterSpacing, marginTop, textAlign }) {
    return (
        <Text
            selectable={selectable}
            ellipsizeMode={ellipsizeMode}
            numberOfLines={numberOfLines}
            style={{
                fontFamily: fontFamily,
                opacity: opacity,
                maxWidth: maxWidth,
                flex: flex,
                flexWrap: flexWrap,
                margin: margin,
                fontSize: size,
                color: color,
                fontWeight: weight,
                paddingLeft: paddingLeft,
                paddingRight: paddingRight,
                lineHeight: lineHeight,
                marginTop: marginTop,
                marginBottom: marginBottom,
                alignSelf: alignSelf,
                letterSpacing: letterSpacing,
                marginVertical: marginVertical,
                paddingHorizontal: paddingHorizontal,
                textAlign: textAlign
            }}>
            {textWrap && text.length > 15
                ? text.substring(0, 12) + '...'
                : text}
        </Text>
    )
}
