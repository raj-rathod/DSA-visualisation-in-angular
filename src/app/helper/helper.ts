export class Helper{
     static setListwithTitleHtml(title: string, list:string[]): string{
          let listHtml = `<h4>${title}</h4>`;
          listHtml += `<ul>`;
          list.forEach(listItem =>{
            listHtml += `<li>${listItem}</li>`;
          });
          listHtml += `</ul>`;

          return listHtml;
     }

     static setExampleImage(title:string, url:string): string {
      return `<h4>${title}</h4> <div class="text-center"><img src="${url}" class="img-fluid col-md-7" alt="${title}" /></div>`;
     }

     static setHeader(header:string):string {
          return `<p>${header}</p>`
     }

     static setTitleDescription(title:string, description:string):string {
          return `<h4>${title}</h4> <p>${description}</p>`;
     }

}