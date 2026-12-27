'use strict';
for(const [group,books] of Object.entries(readinessMarks)){
 for(const [code,lessons] of Object.entries(books)){
  const book=teaching[group][code];if(!book)continue;
  for(const [folio,model] of Object.entries(lessons))book.lessons[folio]=model;
 }
}
