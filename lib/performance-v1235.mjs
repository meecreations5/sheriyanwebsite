// Do not apply a generated bundle when the actual page stylesheet sequence differs.
export function matchingCssBundle(sheets, entry){
 return entry&&Array.isArray(entry.sheets)&&Array.isArray(entry.files)&&entry.files.length&&entry.sheets.length===sheets.length&&sheets.every((sheet,i)=>entry.sheets[i]===sheet)&&entry.files.every(file=>/^sh-css-[a-f0-9]{20}\.css$/.test(file))?entry.files:null;
}
