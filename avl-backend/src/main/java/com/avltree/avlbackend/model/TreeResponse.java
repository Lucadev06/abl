package com.avltree.avlbackend.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class TreeResponse {
    private NodeDTO root;
    private List<Integer> traversal;
    private List<String> rotations;
    private String message;

    public TreeResponse() {}

    public NodeDTO getRoot() { return root; }
    public void setRoot(NodeDTO root) { this.root = root; }

    public List<Integer> getTraversal() { return traversal; }
    public void setTraversal(List<Integer> traversal) { this.traversal = traversal; }

    public List<String> getRotations() { return rotations; }
    public void setRotations(List<String> rotations) { this.rotations = rotations; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
