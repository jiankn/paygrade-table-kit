// Package paygrade reads two-column grade and service-band CSV files.
// Compare the column layout with the [Military Pay Chart] before importing.
// Validation checks the axes independently, not eligibility or pay amounts.
//
// [Military Pay Chart]: https://militarypaychart.org/
package paygrade

import (
 "encoding/csv"
 "fmt"
 "io"
 "strings"
)

// Key identifies a table position. Band zero is the first column.
type Key struct {
 Grade string
 Band int
}

// Read consumes headerless CSV, rejecting unknown labels and duplicate keys.
// It returns no partial records on error. Use canonical grades such as E-5.
func Read(r io.Reader) ([]Key, error) {
 c:=csv.NewReader(r)
 c.FieldsPerRecord=2
 seen:=map[Key]int{}
 var keys []Key
 for {
  row,err:=c.Read()
  if err==io.EOF{return keys,nil}
  if err!=nil{return nil,err}
  line,_:=c.FieldPos(0)
  grade:=strings.ToUpper(strings.TrimSpace(row[0]))
  switch grade {
  case "E-1","E-2","E-3","E-4","E-5","E-6","E-7","E-8","E-9","O-1","O-10","O-1E","O-2","O-2E","O-3","O-3E","O-4","O-5","O-6","O-7","O-8","O-9","W-1","W-2","W-3","W-4","W-5":
  default:return nil,fmt.Errorf("line %d: unknown grade",line)
  }
  band,ok:=map[string]int{"0":0,"2":2,"3":3,"4":4,"6":6,"8":8,"10":10,"12":12,"14":14,"16":16,"18":18,"20":20,"22":22,"24":24,"26":26,"28":28,"30":30,"32":32,"34":34,"36":36,"38":38,"40":40}[strings.TrimSpace(row[1])]
  if !ok{return nil,fmt.Errorf("line %d: unknown band",line)}
  k:=Key{grade,band}
  if prev,ok:=seen[k];ok{return nil,fmt.Errorf("line %d repeats line %d",line,prev)}
  seen[k]=line
  keys=append(keys,k)
 }
}
