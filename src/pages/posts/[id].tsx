import { getAllPostIds, getPostData } from "../../../lib/posts";
import { GetStaticProps, GetStaticPaths } from "next";
import { serialize } from "next-mdx-remote/serialize";
import { MDXRemote, MDXRemoteSerializeResult } from "next-mdx-remote";

export default function Post({ postData, content }: { postData: any, content: MDXRemoteSerializeResult }) {
  return (
    <article className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="mb-4 text-4xl font-bold tracking-tighter">{postData.title}</h1>
      <div className="mb-8 text-zinc-500">{postData.date}</div>
      <div className="prose prose-zinc dark:prose-invert">
        <MDXRemote {...content} />
      </div>
    </article>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = getAllPostIds();
  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const postData = await getPostData(params?.id as string);
  const content = await serialize(postData.content);
  return {
    props: {
      postData,
      content,
    },
  };
};
