# Figma-to-Flutter Complete Mapping Guide

## Widget Mapping Reference

### Layout Components

#### Figma Frame → Flutter Scaffold + Container

```dart
// Figma Frame:
{
  "type": "FRAME",
  "width": 375,
  "height": 812,
  "backgroundColor": {"r": 1, "g": 1, "b": 1, "a": 1}
}

// Flutter Code:
Scaffold(
  backgroundColor: Color(0xFFFFFFFF), // White
  body: SafeArea(
    child: SingleChildScrollView(
      child: Container(
        width: screenWidth,
        color: Color(0xFFFFFFFF),
        child: Column(children: [...])
      ),
    ),
  ),
)
```

#### Figma AutoLayout Horizontal → Flutter Row

```dart
// Figma AutoLayout H:
{
  "layoutMode": "HORIZONTAL",
  "primaryAxisAlignItems": "CENTER",
  "counterAxisAlignItems": "CENTER",
  "itemSpacing": 16,
  "paddingLeft": 20,
  "paddingRight": 20
}

// Flutter Code:
Padding(
  padding: EdgeInsets.symmetric(horizontal: 20),
  child: Row(
    mainAxisAlignment: MainAxisAlignment.center,
    crossAxisAlignment: CrossAxisAlignment.center,
    children: [
      ... // Children spaced by 16
    ],
  ),
)
```

#### Figma AutoLayout Vertical → Flutter Column

```dart
// Figma AutoLayout V:
{
  "layoutMode": "VERTICAL",
  "primaryAxisAlignItems": "SPACE_BETWEEN",
  "counterAxisAlignItems": "STRETCH",
  "itemSpacing": 24
}

// Flutter Code:
Column(
  mainAxisAlignment: MainAxisAlignment.spaceBetween,
  crossAxisAlignment: CrossAxisAlignment.stretch,
  children: [
    ... // Children spaced by 24
  ],
)
```

### Shape Components

#### Figma Rectangle → Flutter Container

```dart
// Figma Rectangle:
{
  "type": "RECTANGLE",
  "width": 120,
  "height": 60,
  "x": 20,
  "y": 100,
  "fills": [{"r": 0.2, "g": 0.5, "b": 1, "a": 1}],
  "strokeWeight": 2,
  "strokes": [{"r": 0, "g": 0, "b": 0, "a": 0.1}],
  "cornerRadius": 8
}

// Flutter Code:
Container(
  width: 120,
  height: 60,
  decoration: BoxDecoration(
    color: Color.fromARGB(255, 51, 128, 255), // Blue
    border: Border.all(
      color: Colors.black.withOpacity(0.1),
      width: 2,
    ),
    borderRadius: BorderRadius.circular(8),
  ),
)
```

#### Figma Ellipse → Flutter CircleAvatar or ClipRRect

```dart
// Figma Ellipse:
{
  "type": "ELLIPSE",
  "width": 60,
  "height": 60,
  "fills": [{"r": 0.2, "g": 0.6, "b": 1, "a": 1}]
}

// Flutter Code (Simple):
CircleAvatar(
  radius: 30,
  backgroundColor: Color.fromARGB(255, 51, 153, 255),
)

// Or with Image:
CircleAvatar(
  radius: 30,
  backgroundImage: NetworkImage('https://...'),
)
```

### Text Components

#### Figma Text → Flutter Text Widget

```dart
// Figma Text:
{
  "type": "TEXT",
  "characters": "Hello World",
  "style": {
    "fontFamily": "Inter",
    "fontSize": 24,
    "fontWeight": 700,
    "letterSpacing": -0.5,
    "lineHeightPx": 32,
    "fills": [{"r": 0, "g": 0, "b": 0, "a": 1}]
  }
}

// Flutter Code:
Text(
  "Hello World",
  style: TextStyle(
    fontFamily: 'Inter',
    fontSize: 24,
    fontWeight: FontWeight.w700,
    letterSpacing: -0.5,
    height: 32 / 24, // lineHeight / fontSize
    color: Color(0xFF000000),
  ),
)
```

## Color Conversion Formulas

### HEX to Flutter Color

```dart
// Figma: backgroundColor.hex = "FF5733"
Color(0xFFFF5733)

// Formula: Color(0xFF + hexValue)
```

### RGB to Flutter Color

```dart
// Figma RGB:
{"r": 0.5, "g": 0.7, "b": 0.9, "a": 1}

// Formula:
// r_int = round(r * 255) = 128
// g_int = round(g * 255) = 179
// b_int = round(b * 255) = 230

Color.fromARGB(255, 128, 179, 230)

// Or with opacity:
{"r": 0.5, "g": 0.7, "b": 0.9, "a": 0.8}
Color.fromARGB(204, 128, 179, 230) // 0.8 * 255 = 204
```

### Complete Conversion Helper

```dart
// Use this in generatedFlutterCode:

Color figmaColorToFlutter(figmaColor) {
  if (figmaColor == null) return Colors.white;
  
  int r = (figmaColor['r'] * 255).round();
  int g = (figmaColor['g'] * 255).round();
  int b = (figmaColor['b'] * 255).round();
  int a = (figmaColor['a'] * 255).round();
  
  return Color.fromARGB(a, r, g, b);
}

// Usage:
color: figmaColorToFlutter(figmaNode.fills[0])
```

## Shadow Conversion

### Figma DROP_SHADOW to Flutter BoxShadow

```dart
// Figma Shadow:
{
  "type": "DROP_SHADOW",
  "offset": {"x": 0, "y": 4},
  "radius": 12,
  "color": {"r": 0, "g": 0, "b": 0, "a": 0.15}
}

// Flutter Code:
BoxShadow(
  offset: Offset(0, 4),
  blurRadius: 12,
  color: Color.fromARGB(38, 0, 0, 0), // 0.15 * 255 = 38
  spreadRadius: 0,
)
```

### Multiple Shadows

```dart
// In Container decoration:
decoration: BoxDecoration(
  boxShadow: [
    BoxShadow(
      offset: Offset(0, 4),
      blurRadius: 12,
      color: Colors.black.withOpacity(0.15),
    ),
    BoxShadow(
      offset: Offset(0, 1),
      blurRadius: 3,
      color: Colors.black.withOpacity(0.08),
    ),
  ],
)
```

## Typography Conversion

### Font Weight Mapping

```dart
// Figma fontWeight → Flutter FontWeight
Figma → Flutter
100 → FontWeight.w100 (Thin)
200 → FontWeight.w200 (Light)
300 → FontWeight.w300 (Light)
400 → FontWeight.w400 (Normal)
500 → FontWeight.w500 (Medium)
600 → FontWeight.w600 (SemiBold)
700 → FontWeight.w700 (Bold)
800 → FontWeight.w800 (ExtraBold)
900 → FontWeight.w900 (Black)
```

### Text Style Complete Example

```dart
// Figma Text Node:
{
  "characters": "Welcome",
  "style": {
    "fontFamily": "Poppins",
    "fontSize": 32,
    "fontWeight": 700,
    "letterSpacing": 1.5,
    "lineHeightPx": 40,
    "fills": [{"r": 0.1, "g": 0.1, "b": 0.1, "a": 1}],
    "textAlignHorizontal": "LEFT"
  }
}

// Flutter Code:
Text(
  'Welcome',
  textAlign: TextAlign.left,
  style: TextStyle(
    fontFamily: 'Poppins',
    fontSize: 32,
    fontWeight: FontWeight.bold,
    letterSpacing: 1.5,
    height: 40 / 32, // 1.25
    color: Color.fromARGB(255, 26, 26, 26),
  ),
)
```

## Responsive Scaling

### Base Responsive Code

```dart
@override
Widget build(BuildContext context) {
  final screenWidth = MediaQuery.of(context).size.width;
  final screenHeight = MediaQuery.of(context).size.height;
  
  // Design base size (usually 375px for mobile)
  const baseWidth = 375.0;
  final scale = screenWidth / baseWidth;
  
  // Apply scaling to values
  final paddingValue = 20 * scale;
  final buttonHeight = 48 * scale;
  
  return Scaffold(
    body: SingleChildScrollView(
      child: Padding(
        padding: EdgeInsets.symmetric(
          horizontal: paddingValue * 0.5,
          vertical: paddingValue,
        ),
        child: Column(
          children: [
            SizedBox(
              height: buttonHeight,
              width: screenWidth - (paddingValue),
              child: ElevatedButton(
                onPressed: () {},
                child: Text('Action'),
              ),
            ),
          ],
        ),
      ),
    ),
  );
}
```

### Responsive Breakpoints

```dart
// Helper function
double responsiveValue({
  required double mobile,      // < 600px
  required double tablet,      // 600px - 1200px
  required double desktop,     // > 1200px
  required BuildContext context,
}) {
  final width = MediaQuery.of(context).size.width;
  
  if (width < 600) return mobile;
  if (width < 1200) return tablet;
  return desktop;
}

// Usage:
padding: EdgeInsets.all(
  responsiveValue(
    mobile: 16,
    tablet: 24,
    desktop: 32,
    context: context,
  ),
)
```

## Alignment Mapping

### Horizontal Alignment

```dart
Figma → Flutter
LEFT → MainAxisAlignment.start
CENTER → MainAxisAlignment.center
RIGHT → MainAxisAlignment.end
SPACE_BETWEEN → MainAxisAlignment.spaceBetween
SPACE_AROUND → MainAxisAlignment.spaceAround
SPACE_EVENLY → MainAxisAlignment.spaceEvenly
```

### Vertical Alignment

```dart
Figma → Flutter
TOP → CrossAxisAlignment.start
CENTER → CrossAxisAlignment.center
BOTTOM → CrossAxisAlignment.end
STRETCH → CrossAxisAlignment.stretch
```

## Constraints Mapping

### Horizontal Constraints

```dart
Figma Constraint → Flutter

FIXED:
width: 120 // Fixed width

STRETCH:
width: double.infinity // Uses parent width

SCALE (90% parent):
width: screenWidth * 0.9
```

### Vertical Constraints

```dart
FIXED: Dynamic fixed height
STRETCH: height: double.infinity
```

## Auto Layout Spacing

### Item Spacing Conversion

```dart
// Figma itemSpacing = 16

// Row:
SizedBox(width: 16)

// Column:
SizedBox(height: 16)

// Using spacer:
Spacer()
```

### Padding Conversion

```dart
// Figma:
{
  "paddingLeft": 20,
  "paddingRight": 20,
  "paddingTop": 16,
  "paddingBottom": 16
}

// Flutter:
Padding(
  padding: EdgeInsets.only(
    left: 20,
    right: 20,
    top: 16,
    bottom: 16,
  ),
  child: ...
)

// Or shorthand:
Padding(
  padding: EdgeInsets.symmetric(
    horizontal: 20,
    vertical: 16,
  ),
  child: ...
)
```

## Image Components

### Figma Image → Flutter Image Widget

```dart
// Figma Image Node:
{
  "type": "FRAME",
  "width": 200,
  "height": 200,
  "fills": [{
    "type": "IMAGE",
    "imageRef": "abc123",
    "scaleMode": "FILL"
  }]
}

// Flutter Code:
Container(
  width: 200,
  height: 200,
  decoration: BoxDecoration(
    image: DecorationImage(
      image: NetworkImage('https://...'),
      fit: BoxFit.cover, // ScaleMode.FILL
    ),
  ),
)

// Or with Image widget:
Image.network(
  'https://...',
  width: 200,
  height: 200,
  fit: BoxFit.cover,
)
```

## Strokes (Borders)

### Figma Stroke → Flutter Border

```dart
// Figma Stroke:
{
  "strokeWeight": 2,
  "strokes": [{"r": 0, "g": 0, "b": 0, "a": 1}],
  "strokeAlign": "INSIDE"
}

// Flutter Code:
decoration: BoxDecoration(
  border: Border.all(
    color: Color(0xFF000000),
    width: 2,
  ),
)

// Individual sides:
border: Border(
  top: BorderSide(color: Color(0xFF000000), width: 2),
  bottom: BorderSide(color: Color(0x00000000), width: 2),
)
```

## Corner Radius

### Figma Corner Radius → Flutter BorderRadius

```dart
// Figma:
{
  "cornerRadius": 8 // All corners
}

// Flutter:
borderRadius: BorderRadius.circular(8)

// Different corners:
{
  "topLeftRadius": 8,
  "topRightRadius": 8,
  "bottomLeftRadius": 0,
  "bottomRightRadius": 0
}

// Flutter:
borderRadius: BorderRadius.only(
  topLeft: Radius.circular(8),
  topRight: Radius.circular(8),
)
```

## Opacity/Blend Mode

### Figma Opacity → Flutter Widget

```dart
// Figma opacity: 0.5

// Flutter:
Opacity(
  opacity: 0.5,
  child: Widget(...)
)

// Or color with alpha:
color: Colors.blue.withOpacity(0.5)
```

## Complete Example: Dashboard Card

### Figma Structure

```json
{
  "name": "Card",
  "type": "FRAME",
  "width": 150,
  "height": 100,
  "layoutMode": "VERTICAL",
  "paddingLeft": 12,
  "paddingRight": 12,
  "paddingTop": 16,
  "paddingBottom": 16,
  "itemSpacing": 8,
  "backgroundColor": {"r": 1, "g": 1, "b": 1, "a": 1},
  "effects": [{
    "type": "DROP_SHADOW",
    "offset": {"x": 0, "y": 2},
    "radius": 8,
    "color": {"r": 0, "g": 0, "b": 0, "a": 0.1}
  }],
  "strokeWeight": 1,
  "strokes": [{"r": 0.9, "g": 0.9, "b": 0.9, "a": 1}],
  "cornerRadius": 12,
  "children": [
    {
      "name": "Title",
      "type": "TEXT",
      "characters": "Revenue",
      "style": {"fontSize": 14, "fontWeight": 600}
    },
    {
      "name": "Value",
      "type": "TEXT",
      "characters": "$12,400",
      "style": {"fontSize": 24, "fontWeight": 700, "fills": [{"r": 0, "g": 0.45, "b": 0.89, "a": 1}]}
    }
  ]
}
```

### Flutter Code

```dart
Container(
  width: 150,
  height: 100,
  decoration: BoxDecoration(
    color: Color(0xFFFFFFFF),
    borderRadius: BorderRadius.circular(12),
    border: Border.all(
      color: Color(0xFFE6E6E6),
      width: 1,
    ),
    boxShadow: [
      BoxShadow(
        offset: Offset(0, 2),
        blurRadius: 8,
        color: Colors.black.withOpacity(0.1),
      ),
    ],
  ),
  padding: EdgeInsets.symmetric(
    horizontal: 12,
    vertical: 16,
  ),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text(
        'Revenue',
        style: TextStyle(
          fontSize: 14,
          fontWeight: FontWeight.w600,
        ),
      ),
      SizedBox(height: 8),
      Text(
        '\$12,400',
        style: TextStyle(
          fontSize: 24,
          fontWeight: FontWeight.w700,
          color: Color(0xFF0072E5), // #0072E5
        ),
      ),
    ],
  ),
)
```

---

## Conversion Checklist

Before finalizing conversion:

- [ ] All widgets use const constructors
- [ ] Colors perfectly match Figma
- [ ] Shadows exactly replicated
- [ ] Typography exact (size, weight, family)
- [ ] Spacing preserved (padding, margins, gaps)
- [ ] Responsive layout implemented
- [ ] BorderRadius correct
- [ ] Borders/strokes converted
- [ ] Images referenced correctly
- [ ] Text content accurate
- [ ] No magic numbers (all from Figma)
- [ ] Code compiles without errors
- [ ] Tested on multiple screen sizes

---

**See:** [README.md](./README.md) | [DEPLOYMENT.md](./DEPLOYMENT.md)
