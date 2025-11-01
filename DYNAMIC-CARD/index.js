const posts = [
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },

    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
    {
        title: "this is title 1",
        body: "this is body 1",
    },
];

const postselemet = document.querySelector(".posts");
const loadalldata = () => {
    posts.map(() => {
        const pelement = document.createElement("div");
        pelement.classList.add("post");
        pelement.innerHTML = `
        <h4>this is post title</h4>
             <p>post description here</p> 
        `;
        postselemet.appendChild(pelement);
    });
};
loadalldata();
