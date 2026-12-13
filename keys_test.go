package paygrade

import (
 "strings"
 "testing"
 "fmt"
)

func ExampleRead() {
 keys,err:=Read(strings.NewReader("E-5,4\nO-3E,0"))
 fmt.Println(keys,err)
 // Output: [{E-5 4} {O-3E 0}] <nil>
}

func TestReject(t *testing.T) {
 for _,s:=range []string{"X,0","W-1,5","E-5,4\ne-5,4","E-5"}{
  if keys,err:=Read(strings.NewReader(s));err==nil||keys!=nil{t.Fatal(s)}
 }
}
